export default function ContactSection() {
    return (
        <section id="contact">
            <div className="container" style={{ maxWidth: "800px" }}>
                <h2 style={{ fontSize: "3rem", textAlign: "center", marginBottom: "3rem" }}>
                    No esperes más, Comencemos!
                </h2>
                <div className="card">
                    <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <div className="form-group" style={{ marginBottom: "0" }}>
                            <input type="text" className="form-control" placeholder="Nombre" required />
                        </div>
                        <div className="form-group" style={{ marginBottom: "0" }}>
                            <input type="email" className="form-control" placeholder="Email" required />
                        </div>
                        <div className="form-group" style={{ marginBottom: "0" }}>
                            <textarea className="form-control" rows={5} placeholder="Tu mensaje..." required></textarea>
                        </div>
                        <button type="submit" className="btn" style={{ marginTop: "1rem" }}>Enviar Mensaje</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
