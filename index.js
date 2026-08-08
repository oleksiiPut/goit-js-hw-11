import{a as l,S as d,i as a}from"./assets/vendor-S2qh7U4E.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const g="28245233-b42719d95300d696a532045bb",h="https://pixabay.com/api/";l.defaults.baseURL=h;function y(o){const r={key:g,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0};return l.get("",{params:r}).then(i=>i.data)}const c=document.querySelector(".gallery"),u=document.querySelector(".loader"),b=new d(".gallery a",{captionsData:"alt",captionDelay:250});function L(o){const r=o.map(({webformatURL:i,largeImageURL:n,tags:e,likes:t,views:s,comments:m,downloads:p})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${n}">
          <img
            class="gallery-image"
            src="${i}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <ul class="info">
          <li class="info-item">
            <p class="info-item-label">Likes</p>
            <p class="info-item-value">${t}</p>
          </li>
          <li class="info-item">
            <p class="info-item-label">Views</p>
            <p class="info-item-value">${s}</p>
          </li>
          <li class="info-item">
            <p class="info-item-label">Comments</p>
            <p class="info-item-value">${m}</p>
          </li>
          <li class="info-item">
            <p class="info-item-label">Downloads</p>
            <p class="info-item-value">${p}</p>
          </li>
        </ul>
      </li>
    `).join("");c.insertAdjacentHTML("beforeend",r),b.refresh()}function S(){c.innerHTML=""}function q(){u.hidden=!1}function v(){u.hidden=!0}const f=document.querySelector(".form");f.addEventListener("submit",w);function w(o){o.preventDefault();const r=o.target.elements["search-text"].value.trim();if(!r){a.warning({title:"Warning",message:"Please enter a search query.",position:"topRight"});return}S(),q(),y(r).then(i=>{if(!i.hits||i.hits.length===0){a.info({title:"Nothing found",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(i.hits)}).catch(i=>{a.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(i)}).finally(()=>{v(),f.reset()})}
//# sourceMappingURL=index.js.map
