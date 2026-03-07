export default function AboutSection() {
    return (
        <section id="about">
            <div className="container grid-2">
                <div className="card" style={{ height: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <p style={{ opacity: 0.5 }}>Foto David Garcia</p>
                </div>
                <div>
                    <h2 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Me llamo David García</h2>
                    <p style={{ fontSize: "1.5rem", lineHeight: 1.6, opacity: 0.9 }}>
                        Y estoy para ayudarte a buscar soluciones a ese &quot;cuello de botella&quot; que tienes en tu negocio.
                    </p>
                </div>
            </div>
        </section>
    );
}
