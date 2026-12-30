/* DOFINI Productions — scripts principaux */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Année courante ---------- */
  $$('[data-annee]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Menu mobile ---------- */
  var burger = $('#burger');
  var nav = $('#nav-principale');
  if (burger && nav) {
    var setMenu = function (ouvert) {
      document.body.classList.toggle('nav-ouvert', ouvert);
      burger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
      burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    burger.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('nav-ouvert'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (!document.body.classList.contains('nav-ouvert')) return;
      if (!e.target.closest('.entete')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-ouvert')) {
        setMenu(false);
        burger.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Mot animé du hero ---------- */
  var mot = $('#mot');
  if (mot && !reduit) {
    var mots = ['événements', 'vidéos', 'photos', 'logos', 't-shirts'];
    var i = 0;
    setInterval(function () {
      mot.classList.add('sort');
      setTimeout(function () {
        i = (i + 1) % mots.length;
        mot.textContent = mots[i];
        mot.classList.remove('sort');
      }, 320);
    }, 2600);
  }

  /* ---------- Apparition au défilement ---------- */
  if ('IntersectionObserver' in window && !reduit) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('vu');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { obs.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('vu'); });
  }

  /* ---------- Onglets tarifs ---------- */
  var onglets = $$('.onglets button');
  if (onglets.length) {
    var panneaux = $$('.pan');
    var activer = function (id) {
      onglets.forEach(function (b) {
        b.setAttribute('aria-selected', b.getAttribute('data-pan') === id ? 'true' : 'false');
      });
      panneaux.forEach(function (p) { p.hidden = p.id !== 'pan-' + id; });
    };
    onglets.forEach(function (b) {
      b.addEventListener('click', function () { activer(b.getAttribute('data-pan')); });
    });
    activer('mariage');
  }

  /* ---------- Galerie : filtres + lightbox ---------- */
  var filtres = $$('.filtres button');
  var oeuvres = $$('.oeuvre');
  if (filtres.length && oeuvres.length) {
    filtres.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filtres.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var f = btn.getAttribute('data-filtre');
        oeuvres.forEach(function (o) {
          o.hidden = (f !== 'tous' && o.getAttribute('data-categorie') !== f);
        });
      });
    });
  }

  var lightbox = $('#lightbox');
  if (lightbox) {
    var imgLb = $('#lightbox-img');
    var capLb = $('#lightbox-caption');
    var btnFermer = $('#lightbox-fermer');
    var dernierFocus = null;
    var ouvrirLb = function (bouton) {
      var img = bouton.querySelector('img');
      var figcaption = bouton.parentElement.querySelector('figcaption');
      dernierFocus = bouton;
      imgLb.src = bouton.getAttribute('data-full') || img.currentSrc || img.src;
      imgLb.alt = img.alt || '';
      capLb.textContent = figcaption ? figcaption.textContent.trim() : '';
      lightbox.classList.add('ouvert');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      btnFermer.focus();
    };
    var fermerLb = function () {
      lightbox.classList.remove('ouvert');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (dernierFocus) dernierFocus.focus();
    };
    $$('.oeuvre button').forEach(function (btn) {
      btn.addEventListener('click', function () { ouvrirLb(btn); });
    });
    btnFermer.addEventListener('click', fermerLb);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) fermerLb(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('ouvert')) fermerLb();
    });
  }

  /* ---------- Avis clients ---------- */
  var AVIS = window.AVIS || [];
  var listeAccueil = $('#avis-accueil');
  var videAccueil = $('#avis-accueil-vide');
  var listePage = $('#liste-avis');
  var videPage = $('#avis-vide');
  var blocNote = $('#note-moyenne');

  var etoiles = function (note) {
    var s = '';
    for (var i = 1; i <= 5; i++) s += i <= note ? '★' : '☆';
    return s;
  };

  var rendreAvis = function (conteneur, avis, avecDate) {
    avis.forEach(function (a) {
      var bloc = document.createElement('article');
      bloc.className = 'avis';
      var titre = document.createElement('div');
      titre.className = 'etoiles';
      titre.setAttribute('aria-label', 'Note : ' + a.note + ' sur 5');
      titre.textContent = etoiles(a.note);
      var texte = document.createElement('p');
      texte.textContent = '« ' + a.texte + ' »';
      var auteur = document.createElement('p');
      auteur.className = 'auteur';
      auteur.innerHTML = '<strong></strong> · <span></span>';
      auteur.querySelector('strong').textContent = a.nom;
      auteur.querySelector('span').textContent = a.prestation + (avecDate && a.date ? ' · ' + a.date : '');
      bloc.appendChild(titre);
      bloc.appendChild(texte);
      bloc.appendChild(auteur);
      conteneur.appendChild(bloc);
    });
  };

  if (AVIS.length) {
    var moyenne = AVIS.reduce(function (s, a) { return s + Number(a.note); }, 0) / AVIS.length;
    if (blocNote) {
      blocNote.hidden = false;
      $('#note-valeur').textContent = moyenne.toFixed(1).replace('.', ',');
      $('#note-etoiles').textContent = etoiles(Math.round(moyenne));
      $('#note-compte').textContent = AVIS.length + (AVIS.length > 1 ? ' avis publiés' : ' avis publié');
    }
    if (listeAccueil) {
      rendreAvis(listeAccueil, AVIS.slice(0, 3), false);
      listeAccueil.hidden = false;
      if (videAccueil) videAccueil.hidden = true;
    }
    if (listePage) {
      rendreAvis(listePage, AVIS, true);
      listePage.hidden = false;
      if (videPage) videPage.hidden = true;
    }
  } else {
    if (listeAccueil) listeAccueil.hidden = true;
    if (videAccueil) videAccueil.hidden = false;
    if (listePage) listePage.hidden = true;
    if (videPage) videPage.hidden = false;
    if (blocNote) blocNote.hidden = true;
  }

  /* Formulaire « Laisser un avis » */
  var formAvis = $('#form-avis');
  if (formAvis) {
    formAvis.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!formAvis.reportValidity()) return;
      var f = new FormData(formAvis);
      var note = f.get('note') || '5';
      var texte = [
        'Bonjour DOFINI Productions, je souhaite laisser un avis.',
        'Nom : ' + (f.get('nom') || ''),
        'Prestation : ' + (f.get('prestation') || ''),
        'Note : ' + note + '/5',
        'Avis : ' + (f.get('message') || ''),
        'J\'accepte que mon avis soit publié sur le site.'
      ].join('\n');
      window.open('https://wa.me/22678600550?text=' + encodeURIComponent(texte), '_blank', 'noopener');
    });
  }

  /* ---------- Réservation ---------- */
  var OFFRES = {
    mariage: ['Photo : 60 000 FCFA', 'Photo & Vidéo : 75 000 FCFA', 'Photo & Vidéo + : 150 000 FCFA'],
    bapteme: ['Photo : 30 000 FCFA', 'Photo & Vidéo : 50 000 FCFA', 'Photo & Vidéo + : 100 000 FCFA'],
    soutenance: ['Photo : 30 000 FCFA', 'Photo & Vidéo : 50 000 FCFA', 'Photo & Vidéo + : 100 000 FCFA']
  };

  var form = $('#reservation');
  if (form) {
    var ev = $('#evenement');
    var formule = $('#formule');

    var remplir = function () {
      formule.innerHTML = '';
      var liste = OFFRES[ev.value] || [];
      liste.forEach(function (t) {
        var o = document.createElement('option');
        o.value = t;
        o.textContent = t;
        formule.appendChild(o);
      });
      var aDiscuter = document.createElement('option');
      aDiscuter.value = 'À discuter';
      aDiscuter.textContent = 'À discuter';
      formule.appendChild(aDiscuter);
    };
    remplir();
    ev.addEventListener('change', remplir);

    var params = new URLSearchParams(window.location.search);
    if (OFFRES[params.get('type')]) {
      ev.value = params.get('type');
      remplir();
      var n = Number(params.get('option'));
      if (n >= 1 && n <= 3) formule.selectedIndex = n - 1;
    }

    var date = $('#date');
    if (date) {
      var d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      date.min = d.toISOString().slice(0, 10);
    }

    /* Texte du message WhatsApp (partagé) */
    var texteWa = function () {
      var f = new FormData(form);
      return [
        'Bonjour DOFINI Productions, je souhaite réserver.',
        'Nom : ' + (f.get('nom') || ''),
        'Téléphone : ' + (f.get('telephone') || ''),
        'Événement : ' + (ev.options[ev.selectedIndex] ? ev.options[ev.selectedIndex].text : ''),
        'Formule : ' + (f.get('formule') || ''),
        'Date : ' + (f.get('date') ? String(f.get('date')).split('-').reverse().join('/') : ''),
        'Lieu : ' + (f.get('lieu') || ''),
        f.get('message') ? 'Précisions : ' + f.get('message') : ''
      ].filter(Boolean).join('\n');
    };
    var envoyerWa = function () {
      window.location.href = 'https://wa.me/22678600550?text=' + encodeURIComponent(texteWa());
    };

    /* Sans Netlify Forms (ex. Cloudflare Pages) : l'envoi principal passe par WhatsApp */
    var surNetlify = form.hasAttribute('data-netlify');
    if (!surNetlify) {
      var btnPrincipal = form.querySelector('button[type="submit"]');
      if (btnPrincipal) btnPrincipal.textContent = 'Envoyer par WhatsApp';
    }

    /* Mémoriser pour la page de confirmation, puis envoyer selon la cible */
    form.addEventListener('submit', function (e) {
      try {
        var f = new FormData(form);
        var recap = {};
        ['nom', 'telephone', 'email', 'evenement', 'formule', 'date', 'lieu', 'message'].forEach(function (k) {
          recap[k] = f.get(k) || '';
        });
        window.localStorage.setItem('dofini-recap', JSON.stringify(recap));
      } catch (err) { /* stockage indisponible : on ignore */ }
      if (!surNetlify) {
        e.preventDefault();
        envoyerWa();
      }
    });

    /* Envoi par WhatsApp */
    var parWa = $('#par-wa');
    if (parWa) {
      parWa.addEventListener('click', function () {
        if (!form.reportValidity()) return;
        envoyerWa();
      });
    }
  }

  /* ---------- Page Merci ---------- */
  var recap = $('#recap');
  if (recap) {
    try {
      var data = JSON.parse(window.localStorage.getItem('dofini-recap') || 'null');
      if (data) {
        var lignes = [
          ['Nom', data.nom],
          ['Téléphone', data.telephone],
          ['Événement', data.evenement],
          ['Formule', data.formule],
          ['Date', data.date ? data.date.split('-').reverse().join('/') : ''],
          ['Lieu', data.lieu]
        ];
        var dl = document.createElement('dl');
        dl.className = 'recap-liste';
        lignes.forEach(function (l) {
          if (!l[1]) return;
          var dt = document.createElement('dt'); dt.textContent = l[0];
          var dd = document.createElement('dd'); dd.textContent = l[1];
          dl.appendChild(dt); dl.appendChild(dd);
        });
        recap.appendChild(dl);
        window.localStorage.removeItem('dofini-recap');
      } else {
        recap.innerHTML = '<p class="muted">Votre demande a bien été envoyée. Nous vous contactons rapidement pour confirmer la date.</p>';
      }
    } catch (err) {
      recap.innerHTML = '<p class="muted">Votre demande a bien été envoyée. Nous vous contactons rapidement pour confirmer la date.</p>';
    }
  }
})();
