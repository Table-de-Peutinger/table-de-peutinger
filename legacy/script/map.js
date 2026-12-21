      const map = L.map('map', {
        crs: L.CRS.Simple,
        preferCanvas: true,
        minZoom: -4.70,
        maxZoom: 1,
        zoomDelta: 1,
        zoomSnap: 0.05,
      });

      // Sert à régler les limites de la cartes et à définir le système d'unité cartographique en pixels (y, x)
      const bounds = [[0, 0], [2953, 46380]];

      // Ajoute la source du fond de carte en format non-géographique
      const image = L.imageOverlay('src/Tabula_Peutingeriana_Miller.jpg', bounds)
        .addTo(map);
      map.fitBounds(bounds);

      // Bouton Fullscreen
      new L.Control.FullScreen({
        position: 'topright', // change the position of the button can be topleft, topright, bottomright or bottomleft, default topleft
        title: 'Entrer en mode plein écran', // change the title of the button, default Full Screen
        titleCancel: 'Quitter le mode plein écran', // change the title of the button when fullscreen is on, default Exit Full Screen
        content: null, // change the content of the button, can be HTML, default null
        forceSeparateButton: true, // force separate button to detach from zoom buttons, default false
        forcePseudoFullscreen: false, // force use of pseudo full screen even if full screen API is available, default false
        fullscreenElement: false // Dom element to render in full screen, false by default, fallback to map._container
      }).addTo(map);

      // Ajouter une sidebar
      var sidebar = L.control.sidebar('sidebar', {
        position: 'right' // left or right
      });
      map.addControl(sidebar);
      sidebar.hide(); // démarre cachée
      const sidebarTitle = document.querySelector('#sidebar h2');

      // Définir un style pour les éléments du GeoJSON
      var polygonStyle = {
        "color": "transparent",
      }

      // Style par défaut des points
      const defaultMarkerStyle = {
        radius: 5,
        fillColor: '#3C9D51',
        color: '#fff',
        weight: 1.75,
        opacity: 1,
        fillOpacity: 1,
        className: 'default-marker-shadow'
      }

      // Style par défaut des points sélectionnés
      const activeMarkerStyle = {
        radius: 10,
        fillColor: '#3C9D51',
        color: '#fff',
        weight: 3,
        opacity: 1,
        fillOpacity: 1,
        className: 'active-marker-shadow'
      };

      let selectedPoint = null;
      let selectedPolygon = null;
      let polygonLayer = null;

      // Charger le fichier polygon GeoJSON 
      fetch('../data/positions/polygon_layer.geojson')
        .then(response => response.json()) // Convertir la réponse en JSON
        .then(data => {
          // Ajouter l'objet GeoJSON à la carte
          polygonLayer = L.geoJSON(data, {
            onEachFeature: function (feature, layer) {
              // Ajouter une info-bulle
              layer.bindPopup('<h2>' + feature.properties.Nom + '</h2> <br>' + 'Nom Latin: ' + feature.properties.Nom_lat + feature.properties.Pays + '<br>' + 'Nom Français: ' + feature.properties.Nom_fr,
                {
                  offset: [0, -50], // Ajustement de la position de la popup
                  className: 'custom-popup' // Style du Popup
                });
              // Ajouter un événement de clic pour zoomer sur les entités
              layer.on("click", function () {
                //Réinitialiser les styles des points et des polygones sélectionnés
                if (selectedPoint) {
                  selectedPoint.setStyle(defaultMarkerStyle);
                  selectedPoint = null;
                }
                if (selectedPolygon && selectedPolygon !== this) {
                  selectedPolygon.setStyle({ color: "transparent" });
                }
                selectedPolygon = this;
                this.setStyle({ color: "red", weight: 3 });
                //Permet de centrer le popup à la géométrie du polygone
                const center = layer.getBounds().getCenter();
                this.openPopup(center);
                map.flyToBounds(layer.getBounds(), { duration: 0.8 }); //Effet zoom smooth et vitesse de déplacement du zoom
                //Afficher les informations dans la sidebar
                sidebarTitle.textContent = feature.properties.Nom;
                const sidebarDescription = document.querySelector('#sidebar-description');
                function getDescription(text) {
                  if (!text || text === "NULL" || text.trim() === "") {
                    return "Aucune description n’est disponible pour cette entité." + "<br>" + "<br>"+"Aidez-nous à améliorer cette carte en contribuant à son enrichissement. Veuillez cliquer sur le lien ci-dessous pour nous envoyer un message." + "<br>"+"<br> Dorian ANTOINE pour l'équipe de développement" + "<br>" + "<br><a href='page/contacts.html' title='Contactez-nous'>Contactez-nous</a>";
                  }
                  return text;
                }
                sidebarDescription.innerHTML = `<p>${ getDescription(feature.properties.desc) }</p>`;
                sidebar.show();
              });
              // Changer la couleur du polygone au survol de la souris
              layer.on("mouseover", function () {
                if (selectedPolygon !== this) {
                  this.setStyle({ color: "red", weight: 3 });
                }
              });
              // Remettre la couleur d'origine à la sortie de la souris
              layer.on("mouseout", function () {
                if (selectedPolygon !== this) {
                  this.setStyle({ color: "transparent" });
                }
              });
            },
            // Appliquer le style défini précédemment (var polygonStyle)
            style: polygonStyle
          }).addTo(map);
        })

      // Permet de régler l'échelle de visibilité des points en fonction du zoom
      let pointLayer;

      function updatePointVisibility() {
        const zoom = map.getZoom();
        const seuil = -2; // ajuste selon ton besoin
        if (zoom < seuil) {
          if (map.hasLayer(pointLayer)) {
            map.removeLayer(pointLayer);
          }
        } else {
          if (!map.hasLayer(pointLayer)) {
            map.addLayer(pointLayer);
          }
        }
      }

      // Charger le fichier point GeoJSON
      fetch('../data/positions/point_layer.geojson')
        .then(response => response.json())
        .then(data => {
          pointLayer = L.geoJSON(data, {
            //Change l'icone par défaut des points
            pointToLayer: function (feature, latlng) {
              return L.circleMarker(latlng, defaultMarkerStyle)
            },
            onEachFeature: function (feature, layer) {
              // Popup
              layer.bindPopup('<h2>' + feature.properties.Nom + '</h2> <br>' + 'Nom Latin: ' + feature.properties.Nom_lat + feature.properties.Pays + '<br>' + 'Nom Français: ' + feature.properties.Nom_fr,
                {
                  offset: [0, -15],
                  className: 'custom-popup'
                });
              // Zoom sur les points
              layer.on("click", function (e) {
                L.DomEvent.stop(e);
                if (selectedPolygon) {
                  selectedPolygon.setStyle({ color: "transparent" });
                  selectedPolygon = null;
                }
                if (selectedPoint && selectedPoint !== this) {
                  selectedPoint.setStyle(defaultMarkerStyle);
                }
                selectedPoint = this;
                this.setStyle(activeMarkerStyle);
                this.bringToFront();
                map.flyTo(this.getLatLng(), 1, { duration: 0.8 }); //Varier la vitesse du zoom
                sidebarTitle.textContent = feature.properties.Nom;
                const sidebarDescription = document.querySelector('#sidebar-description');
                function getDescription(text) {
                  if (!text || text === "NULL" || text.trim() === "") {
                    return "Aucune description n’est disponible pour cette entité." + "<br>" + "<br>"+"Aidez-nous à améliorer cette carte en contribuant à son enrichissement. Veuillez cliquer sur le lien ci-dessous pour nous envoyer un message." + "<br>"+"<br> Dorian ANTOINE pour l'équipe de développement" + "<br>" + "<br><a href='page/contacts.html' title='Contactez-nous'>Contactez-nous</a>";
                  }
                  return text;
                }
                sidebarDescription.innerHTML = `<p>${ getDescription(feature.properties.desc) }</p>`;
                sidebar.show();
              });


              // Changer la couleur du point au survol de la souris
              layer.on("mouseover", function () {
                if (selectedPoint !== this) {
                  this.setStyle({ color: "red", weight: 2 });
                }
              });
              // Remettre la couleur d'origine à la sortie de la souris
              layer.on("mouseout", function () {
                if (selectedPoint === this) {
                  this.setStyle(activeMarkerStyle);
                } else {
                  this.setStyle(defaultMarkerStyle);
                }
              });
            }
          }).addTo(map);

          // Permet de reset les sélections lorsqu'on clique sur la carte
          map.on('click', function () {
            if (selectedPoint) {  //Condition pour les points
              selectedPoint.setStyle(defaultMarkerStyle);
              selectedPoint = null;
            }
            if (selectedPolygon) { // Condition pour les polygones
              selectedPolygon.setStyle({ color: "transparent" });
              selectedPolygon = null;
            }
            sidebar.hide();
          });

          // Gère le controle de la visibilité des points en fonction du zoom
          updatePointVisibility();
          map.on('zoomend', updatePointVisibility);

          map.attributionControl.addAttribution('Dorian Antoine © 2026 - v.0.1');  // Ajoute une attribution personnalisée
        });