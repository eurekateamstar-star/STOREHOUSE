// 連不到 Worker（*.workers.dev 被機關網路擋）時，自動改走同網域的 /bstauth 轉送
(function () {
  var W = 'https://bst-auth.eurekateamstar.workers.dev', of = window.fetch && window.fetch.bind(window); if (!of) return;
  var P = (function () { try { return new URL('bstauth', document.currentScript.src).href; } catch (e) { return location.origin + '/bstauth'; } })();
  var via = false; try { via = sessionStorage.getItem('bstProxy') === '1'; } catch (e) {}
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf(W) !== 0) return of(input, init);
    var alt = P + url.slice(W.length);
    if (via) return of(alt, init);
    return of(input, init).catch(function (e) {
      if (init && init.signal && init.signal.aborted) throw e;
      via = true; try { sessionStorage.setItem('bstProxy', '1'); } catch (x) {}
      return of(alt, init);
    });
  };
})();
