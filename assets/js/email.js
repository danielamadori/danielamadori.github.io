/* Rimette insieme l'indirizzo di posta della barra laterale.

   Nella pagina non c'e' mai scritto per intero: author-profile.html mette le
   due meta' in due attributi, ciascuna rovesciata e senza chiocciola, e il
   collegamento resta nascosto finche' questo script non lo compone. Chi
   raccoglie indirizzi leggendo l'HTML senza eseguire il JavaScript non trova
   niente da raccogliere; senza JavaScript al visitatore resta l'immagine del
   noscript.

   Sta in un file a parte e non in una riga <script> dentro l'include, perche'
   li' il suo testo e' finito per comparire in pagina, sotto la riga della
   mail, su un browser dove qualcosa trattava l'elemento script come testo. */
(function () {
  function rovescia(s) {
    return (s || '').split('').reverse().join('');
  }

  function componi() {
    var voci = document.querySelectorAll('a.author__email');
    for (var i = 0; i < voci.length; i++) {
      var a = voci[i];
      var nome = rovescia(a.getAttribute('data-nome'));
      var casa = rovescia(a.getAttribute('data-casa'));
      if (!nome || !casa) { continue; }
      var posta = nome + '@' + casa;
      a.href = 'mailto:' + posta;
      a.querySelector('span').textContent = posta;
      a.removeAttribute('data-nome');
      a.removeAttribute('data-casa');
      a.removeAttribute('hidden');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', componi);
  } else {
    componi();
  }
})();
