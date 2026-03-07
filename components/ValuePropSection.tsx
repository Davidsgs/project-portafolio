export default function ValuePropSection() {
    return (
        <section id="value-prop">
            <div className="container grid-2">
                <div>
                    <h2 style={{ fontSize: "3rem", marginBottom: "1rem", lineHeight: 1.2 }}>
                        Automaticemos esos procesos molestos
                    </h2>
                    <p style={{ fontSize: "1.5rem", lineHeight: 1.6, opacity: 0.9 }}>
                        y hagamos que tu empresa llegue más lejos!
                    </p>
                </div>
                <div className="card" style={{ height: "400px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "4rem" }}>
                    <p style={{ opacity: 0.8, fontSize: "1.2rem" }}>
                        Grafico que muestre incremento en procesos manuales a automatizados
                    </p>
                </div>
            </div>
        </section>
    );
}
