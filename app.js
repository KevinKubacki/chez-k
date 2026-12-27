/* ancienne adresse : renvoi vers la nouvelle, avec la même demande (lien de connexion, démo) */
location.replace(new URL('../chez-les-k/', location.href.split(/[?#]/)[0]).href + location.search + location.hash);
