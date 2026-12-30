/* =========================================================
   Statistiques — optionnel, respectueux de la vie privée
   ---------------------------------------------------------
   Ce fichier n'est PAS chargé par défaut.
   Pour activer un suivi (ex. Umami / Plausible, sans cookies) :

   1. Créez un compte et obtenez votre URL de script + identifiant.
   2. Remplacez les valeurs ci-dessous.
   3. Ajoutez avant </body> :
      <script src="/assets/js/analytics.js" defer></script>

   Exemple Umami :
   <script async defer data-website-id="VOTRE_ID"
           src="https://stats.votre-domaine.com/script.js"></script>

   Exemple Plausible :
   <script defer data-domain="dofini-productions-bf.netlify.app"
           src="https://plausible.io/js/script.js"></script>
   ========================================================= */

window.DOFINI_ANALYTICS = {
  active: false,
  // umami: { url: 'https://stats.exemple.com/script.js', id: 'VOTRE_ID' },
  // plausible: { url: 'https://plausible.io/js/script.js', domain: 'dofini-productions-bf.netlify.app' }
};

(function () {
  if (!window.DOFINI_ANALYTICS || !window.DOFINI_ANALYTICS.active) return;
  // Chargement dynamique possible ici. Laissé vide volontairement.
})();
