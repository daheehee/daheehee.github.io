class Header extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <link rel="stylesheet" href="/style.css">

        <div class="header_links" >
          <a href="/index.html"><div class="overlap-container" style="text-align: left" >
              <p class="logo">daheek</p> 
              <p class="blur logo" style="opacity: 1;"">daheek</p>
          </div></a>
      
          <a href="/engineering.html"><p class="logo fade_in_animation">engineering</p> </a>
          <a href="/work.html"><p class="logo fade_in_animation">work</p> </a>
          <a href="/about.html"><p class="logo fade_in_animation">about</p> </a>
          <a href="/contact.html"><p class="logo fade_in_animation">contact</p> </a>
      </div>
    `;
  }
}

customElements.define('header-component', Header);