      // Sélection des éléments HTML interactifs
      const points = document.querySelectorAll('.point');
      const infoBox = document.getElementById('infoBox');
      const infoTitle = document.getElementById('infoTitle');
      const infoDesc = document.getElementById('infoDesc');
      const infoImage = document.getElementById('infoImage');

      // Affichage de l'infobox au survol de chaque point
      points.forEach(point => {
        point.addEventListener('mouseover', e => {
          // Positionnement de l'infobox à côté du point
          infoBox.style.top = (point.offsetTop - 10) + 'px';
          infoBox.style.left = (point.offsetLeft + 25) + 'px';

          // Insertion dynamique du contenu
          infoTitle.textContent = point.dataset.lieu;
          infoDesc.textContent = point.dataset.description;
          infoImage.src = point.dataset.image;

          infoBox.style.display = 'block';
        });

        // Masquer l'infobox quand on quitte le point
        point.addEventListener('mouseout', () => {
          infoBox.style.display = 'none';
        });
      });