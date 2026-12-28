---
layout: page
title: Visualizations
permalink: /viz/
---
More visualizations can be found on our [YouTube channel](https://www.youtube.com/channel/UChmn-JGNa9mfY5H5938jnig).

## Mergers with microphysics

Merger simulations with finite temperature and neutrino transport.

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'MICROPHYS' %}
{% include youtubePlayer.html id=v.youtubeid %}	
{% endif %}
{% endfor %}
</div>


## Eccentric simulations

Merger simulations on large eccentric orbits.

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'ecc' %}
{% include youtubePlayer.html id=v.youtubeid %} 
{% endif %}
{% endfor %}
</div>


## GW170817

Simulations dedicated to follow up on GW170817; the first combined
detection of gravitational waves, a gamma ray burst, and a kilonova.

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'GW170817' %}
{% include youtubePlayer.html id=v.youtubeid %}	
{% endif %}
{% endfor %}
</div>


## PSR J0737-3039 

Simulation of the double pulsar system PSR J0737-3039, anticipating
the emitted gravitational wave signal in more than 50 million years
when the two stars will finally merge.  

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'PSRJ0737-3039' %}
{% include youtubePlayer.html id=v.youtubeid %}	
{% endif %}
{% endfor %}
</div>


## High mass ratio mergers 

Simulation of a merger of two neutron stars with a mass ratio of q=1.5. 

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'HighQ' %}
{% include youtubePlayer.html id=v.youtubeid %}	
{% endif %}
{% endfor %}
</div>


## Merger with a deconfined quark phase  

A merger of two neutron stars with mass configuration corresponding to PSR J1829+2456 with the production of deconfined quarks shown in red. 

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'Quarks' %}
{% include youtubePlayer.html id=v.youtubeid %}    
{% endif %}
{% endfor %}
</div>


## Scattering of compact objects

Encounters of neutron stars in hyperbolic orbits.

<div class="videos">
{% for v in site.viz %}
{% if v.group == 'Scattering' %}
{% include youtubePlayer.html id=v.youtubeid %}    
{% endif %}
{% endfor %}
</div>
