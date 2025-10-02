import React from 'react';
import '../Styles/Story.css'; // Reuse the same Story.css for styling

function CulturalVideos() {
  return (
    <div className="story-wrapper">
      <div className="story-container">
        <h1 className="story-title">Cordilleran Weaving Traditions</h1>
        <p>
          Cordilleran weaving traditions have been passed down for generations,
          showcasing the rich cultural heritage of the indigenous peoples of the
          northern Philippines. Using backstrap looms, weavers create intricate
          patterns and vibrant textiles that tell stories of community, identity,
          and the natural landscape around them. Each handwoven piece is a testament
          to skill, patience, and the enduring connection between culture and craft.
        </p>
        <p>
          The designs are often inspired by the mountains, rivers, flora, and fauna
          surrounding Cordillera communities, with each symbol carrying meaning and
          significance. Weaving is traditionally a communal activity, where elders
          teach younger generations not only the technical skills but also the stories
          and rituals that accompany the craft. Beyond its aesthetic value, Cordilleran
          weaving represents resilience, cultural pride, and the preservation of
          ancestral knowledge in a rapidly modernizing world. Today, these textiles are
          celebrated locally and internationally, reminding us of the artistry, heritage,
          and identity embedded in every carefully crafted thread.
        </p>
      </div>
    </div>
  );
}

export default CulturalVideos;
