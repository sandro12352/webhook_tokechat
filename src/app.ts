import express from 'express';


const app = express();
const port = 4500;

    app.use(express.json());


    app.get('/',(req,res)=>{
        res.send("Hola Mundo");
    })

    app.post('/webhook-tokechat',(req,res)=>{
        const mensaje = req.body.valor?.toLowerCase() || "";
        let faltantes = [];

        // Validaciones básicas
        if (!mensaje.includes("alumno")) faltantes.push("Nombre del alumno");
        if (!mensaje.includes("apoderado")) faltantes.push("Nombre del apoderado");

        // Buscar celular (9 números seguidos)
        if (!mensaje.match(/\b9\d{8}\b/)) faltantes.push("Número de celular");

        // Programas válidos
        if (
            !mensaje.includes("tiger") &&
            !mensaje.includes("kids") &&
            !mensaje.includes("tis")
        ) {
            faltantes.push("Programa al que desea asistir");
        }

        // Fecha u hora (ejemplo simple)
        if (!mensaje.match(/\b\d{1,2}(:\d{2})?\b/)) {
            faltantes.push("Fecha y hora");
        }

        // Si faltan datos → responder error
        if (faltantes.length > 0) {
            return res.json({
            reply: `⚠️ Faltan estos datos:\n- ${faltantes.join("\n- ")}`
            });
        }

        // Si todo está ok → continuar el flujo
        return res.json({
            reply: "🎉 ¡Perfecto! Todos los datos fueron verificados y están completos."
        });
    })

app.listen(port,()=>{
    console.log(`Servidor corriendo en ${port}`)
})