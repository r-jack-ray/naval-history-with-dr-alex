// One list per page. Keep pending rows inside their query so a later search
// (including a history or mode change) can discard them without waiting.
export const batchSize = 24;

export function createSearchResults({
  results, status, showMoreButton, loadResultData, pagefindItem, renderResult, noMatches,
}) {
  const continueButton = document.querySelector("[data-results-continue]");
  const endMessage = document.querySelector("[data-results-end]");
  const moreLabel = showMoreButton.textContent;
  let busy = false;
  let focusOrigin = null;

  // Returning to the same button after tabbing away must not revive a transfer.
  const cancelFocus = () => {
    focusOrigin = null;
  };
  showMoreButton.addEventListener("blur", cancelFocus);
  continueButton.addEventListener("blur", cancelFocus);
  window.addEventListener("blur", cancelFocus);
  window.addEventListener("pagehide", cancelFocus);

  const setBusy = (value) => {
    busy = value;
    results.setAttribute("aria-busy", String(busy));
    showMoreButton.setAttribute("aria-disabled", String(busy));
    continueButton.setAttribute("aria-disabled", String(busy));
    if (busy) {
      status.dataset.searchState = "loading";
    } else {
      status.removeAttribute("data-search-state");
    }
  };

  const loading = (message) => {
    setBusy(true);
    const dots = document.createElement("span");
    dots.className = "search-progress-dots";
    dots.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 3; index += 1) {
      dots.appendChild(document.createElement("span"));
    }
    status.replaceChildren(document.createTextNode(message), dots);
  };

  const reset = () => {
    cancelFocus();
    results.replaceChildren();
    showMoreButton.onclick = null;
    continueButton.onclick = null;
    showMoreButton.hidden = true;
    continueButton.hidden = true;
    endMessage.hidden = true;
    setBusy(false);
  };

  const show = async ({ query, handles, total = handles.length, rank, isCurrent, onError }) => {
    const renderedUrls = new Set();
    let offset = 0;
    let staged = [];
    let failures = 0;
    let standardOrder = false;
    let unavailable = 0;
    let incomplete = 0;

    const finish = (firstTitle = null) => {
      const failed = failures > 0;
      const hasMore = offset < handles.length;
      const shown = renderedUrls.size;
      const notices = [
        standardOrder && "Using standard order because ranking is incomplete.",
        unavailable && `${unavailable} unavailable ${unavailable === 1 ? "result" : "results"} skipped.`,
        incomplete && `${incomplete} incomplete ${incomplete === 1 ? "result" : "results"} skipped.`,
      ].filter(Boolean);
      let message;
      if (failed) {
        message = rank
          ? `We could not rank the matches for "${query}". Please retry.`
          : `We could not load all the matches for "${query}". Please retry.`;
      } else if (!handles.length) {
        message = noMatches;
      } else if (hasMore) {
        message = `Showing ${shown} of ${total} matches for "${query}".`;
      } else {
        message = `${shown} ${shown === 1 ? "match" : "matches"} for "${query}".`;
      }
      setBusy(false);
      status.textContent = [message, ...notices].join(" ");
      showMoreButton.textContent = failed ? "Retry" : moreLabel;
      continueButton.textContent = rank ? "Use standard order" : "Continue without unavailable results";
      endMessage.textContent = ["End of results.", ...notices].join(" ");
      const exhausted = !failed && !hasMore;
      endMessage.hidden = !exhausted || !!firstTitle || (!handles.length && !focusOrigin);

      // Move before hiding the active control, which would drop focus to the body.
      if (focusOrigin && document.activeElement === focusOrigin && isCurrent()) {
        const target = firstTitle ?? (exhausted ? endMessage : showMoreButton);
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: firstTitle ? "start" : "nearest" });
      }
      cancelFocus();
      showMoreButton.hidden = exhausted;
      continueButton.hidden = failures < 2;
    };

    const loadNextBatch = async (skip = false) => {
      // Ranking retries reuse the original general response. A fallback never
      // reaches the ranked-result cache and can still need a card retry.
      if (rank) {
        if (skip) {
          standardOrder = true;
          skip = false;
        } else {
          const ranked = await rank();
          if (!isCurrent()) {
            return;
          }
          if (!ranked) {
            failures += 1;
            finish();
            return;
          }
          handles = ranked;
        }
        rank = undefined;
        failures = 0;
      }

      const items = new Map();
      let invalid = 0;
      while (!skip && items.size < batchSize) {
        // Keep the cursor fixed until the entire slice, including any bounded
        // refill for duplicates, can be committed in the original order.
        const positions = staged.flatMap((row, index) => row.status === "rejected" ? [index] : []);
        if (!positions.length) {
          const count = Math.min(
            batchSize - items.size,
            handles.length - offset - staged.length,
            2 * batchSize - staged.length,
          );
          if (count <= 0) {
            break;
          }
          for (let index = 0; index < count; index += 1) {
            positions.push(staged.length + index);
          }
        }
        const loaded = await Promise.allSettled(
          positions.map(async (index) => loadResultData(handles[offset + index])),
        );
        if (!isCurrent()) {
          return;
        }
        for (const [index, row] of loaded.entries()) {
          staged[positions[index]] = row;
        }
        if (loaded.some((row) => row.status === "rejected")) {
          failures += 1;
          finish();
          return;
        }
        collectItems();
      }

      function collectItems() {
        items.clear();
        invalid = 0;
        for (const row of staged) {
          if (row.status === "rejected") {
            unavailable += 1;
            continue;
          }
          const item = pagefindItem(row.value);
          if (!item) {
            invalid += 1;
          } else if (!renderedUrls.has(item.url) && !items.has(item.url)) {
            items.set(item.url, item);
          }
        }
      }

      if (skip) {
        collectItems();
      }
      const cards = [...items.values()].map(renderResult);
      results.append(...cards);
      for (const url of items.keys()) {
        renderedUrls.add(url);
      }
      incomplete += invalid;
      offset += staged.length;
      staged = [];
      failures = 0;
      finish(cards[0]?.querySelector("h2 a"));
    };

    const onAction = (event) => {
      const button = event.currentTarget;
      if (busy || button.hidden || !isCurrent()) {
        return;
      }
      // Keyboard and assistive clicks have no pointer click count.
      focusOrigin = event.detail === 0 && document.activeElement === button ? button : null;
      loading(`Loading more matches for "${query}"`);
      void loadNextBatch(button === continueButton).catch(onError);
    };
    showMoreButton.onclick = onAction;
    continueButton.onclick = onAction;
    await loadNextBatch();
  };

  return { reset, loading, show };
}
