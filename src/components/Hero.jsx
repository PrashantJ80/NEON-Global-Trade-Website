import './Hero.css'

function Hero(){
return (
    <section className="hero" id='home'>
        <div className='hero-content'>
            <h1>
                Welcome to <span>NEON</span>
            </h1>

            <p>
                Export, import and logistics solutions
                that connect your business with global markets.
            </p>

            <a className="hero-btn" href="#services">
                Explore Our Services
            </a>
        </div>

    </section>
);
}

export default Hero;