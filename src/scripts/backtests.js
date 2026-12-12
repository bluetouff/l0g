(function () {
  function hasSignal(data, key) {
    return !!(data && Array.isArray(data.indices) && data.indices.some(function (item) {
      return item && item.key === key && item.value != null;
    }));
  }

  function mergeDebt(data) {
    if (hasSignal(data, 'debt')) return Promise.resolve(data);
    return fetch('/debt-latest.json', { cache: 'no-store' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (snapshot) {
        var signal = snapshot && snapshot.signal;
        if (!signal || signal.key !== 'debt' || signal.value == null) return data;
        var base = data && typeof data === 'object' ? data : {};
        var indices = Array.isArray(base.indices) ? base.indices.slice() : [];
        indices.push(signal);
        return Object.assign({}, base, { indices: indices });
      });
  }

  function updateRows(data) {
    if (!data || !Array.isArray(data.indices)) return;
    data.indices.forEach(function (item) {
      if (!item || typeof item.key !== "string") return;
      var row = document.querySelector('[data-signal-row="' + CSS.escape(item.key) + '"]');
      if (!row) return;
      var value = row.querySelector('[data-signal-value]');
      if (!value) return;
      value.textContent = item.value != null ? item.value + '/' + (item.scale || 100) : 'n/a';
      if (data.updated) value.setAttribute('title', 'snapshot ' + data.updated);
    });
  }

  fetch('/risk.json', { cache: 'no-store' })
    .then(function (response) { return response.ok ? response.json() : null; })
    .then(mergeDebt)
    .then(updateRows)
    .catch(function () {});
})();
