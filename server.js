import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/contato", async (req, res) => {
  const { nome, email, titulo, mensagem } = req.body;

  console.log("✅ Dados recebidos do frontend:", req.body); // DEBUG

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: titulo,
    text: `Nome: ${nome}\nEmail: ${email}\n\nMensagem:\n${mensagem}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("📧 Email enviado com sucesso!"); // DEBUG
    res.status(200).json({ message: "Email enviado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao enviar email:", error); // DEBUG
    res.status(500).json({ message: "Erro ao enviar o email." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
