import { useState, useEffect } from "react";
import { keyframes } from "@emotion/react";
import {
    TextField,
    Button,
    Box,
    CircularProgress,
    Grid,
    IconButton,
    Tooltip,
    Snackbar,
    Alert,
    ToggleButton,
    ToggleButtonGroup
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import BugReportIcon from "@mui/icons-material/BugReport";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import { gerarCriterio } from "../service/criterioService";
import type { CriterioSelecionado } from "../types/criterioSelecionado";
import { db } from "../db/db";

type Props = {
    criterioSelecionado: CriterioSelecionado | null;
};

const confeteCaindo = keyframes`
    from { transform: translateY(-20px) rotate(0deg); opacity: 1; }
    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
`;

const dadosIniciais = () => ({
    cha: "",
    descricao: "",
    tipo: "bug" as "bug" | "sugestao" | "migracao",
    ambiente: "",
    atualizacoes: "",
    link: "",
    pasta: "",
    solucao: "",
    testes: ""
});

export default function Formulario({ criterioSelecionado }: Props) {
    const [dados, setDados] = useState(dadosIniciais);

    const [resultado, setResultado] = useState("");
    const [loading, setLoading] = useState(false);
    const [confetes, setConfetes] = useState<number | null>(null);

    const [toast, setToast] = useState({
        open: false,
        mensagem: "",
        tipo: "success" as "success" | "error" | "warning" | "info"
    });

    const InputStyle = {
        "& .MuiOutlinedInput-root": {
            "&.Mui-focused fieldset": {
                borderColor: "#523EAD",
            },
        },
        "& .MuiInputLabel-root.Mui-focused": {
            color: "#523EAD",
        },
    };

    const handleChange = (campo: string, valor: string) => {
        setDados((prev) => ({ ...prev, [campo]: valor }));
    };

    useEffect(() => {
        if (criterioSelecionado) {
            setDados({
                cha: criterioSelecionado.cha || "",
                descricao: criterioSelecionado.descricao || "",
                tipo: criterioSelecionado.tipo || "bug",
                ambiente: criterioSelecionado.ambiente || "",
                atualizacoes: criterioSelecionado.atualizacoes || "",
                link: criterioSelecionado.link || "",
                pasta: criterioSelecionado.pasta || "",
                solucao: criterioSelecionado.solucao || "",
                testes: criterioSelecionado.testes || ""
            });

            setResultado(criterioSelecionado.criterio || "");
        } else {
            setDados(dadosIniciais());
            setResultado("");
        }
    }, [criterioSelecionado]);

    const formularioInvalido =
        !dados.cha.trim() ||
        !dados.descricao.trim() ||
        !dados.atualizacoes.trim() ||
        !dados.link.trim() ||
        !dados.solucao.trim();

    const handleSubmit = async () => {
        try {
            setLoading(true);

            const payload = {
                ...dados,
                testes: dados.testes ? dados.testes.split("\n") : []
            };

            const res = await gerarCriterio(payload);

            setResultado(res);

            await db.criterios.add({
                cha: dados.cha,
                descricao: dados.descricao,
                tipo: dados.tipo,
                ambiente: dados.ambiente,
                atualizacoes: dados.atualizacoes,
                link: dados.link,
                pasta: dados.pasta,
                solucao: dados.solucao,
                testes: dados.testes,
                criterio: res,
                criadoEm: new Date()
            });
            setToast({
                open: true,
                mensagem: "Critério gerado com sucesso!",
                tipo: "success"
            });

        } catch (err) {
            console.error(err);

            setToast({
                open: true,
                mensagem: "Erro ao gerar critério",
                tipo: "error"
            });

        } finally {
            setLoading(false);
        }
    };

    const copiarResultado = async () => {
        try {
            await navigator.clipboard.writeText(resultado);
            setConfetes(Date.now());
            window.setTimeout(() => setConfetes(null), 1400);

            setToast({
                open: true,
                mensagem: "Copiado para a área de transferência!",
                tipo: "success"
            });

        } catch {
            setToast({
                open: true,
                mensagem: "Erro ao copiar",
                tipo: "error"
            });
        }
    };

    return (
        <Box sx={{ padding: 3 }}>
            {confetes !== null && (
                <Box sx={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1500, overflow: "hidden" }}>
                    {Array.from({ length: 36 }, (_, index) => (
                        <Box
                            key={`${confetes}-${index}`}
                            sx={{
                                position: "absolute",
                                top: 0,
                                left: `${(index * 37) % 100}%`,
                                width: index % 2 === 0 ? 8 : 6,
                                height: index % 2 === 0 ? 12 : 8,
                                borderRadius: index % 3 === 0 ? "50%" : "1px",
                                backgroundColor: ["#523EAD", "#D32F2F", "#1976D2", "#F9A825", "#8E24AA"][index % 5],
                                animation: `${confeteCaindo} ${0.85 + (index % 5) * 0.12}s ease-in ${index % 6 * 0.06}s forwards`,
                            }}
                        />
                    ))}
                </Box>
            )}
            <Grid container spacing={2}>

                <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                        label="Chamado"
                        fullWidth
                        value={dados.cha}
                        onChange={(e) => handleChange("cha", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 9 }}>
                    <TextField
                        label="Título"
                        fullWidth
                        multiline
                        value={dados.descricao}
                        onChange={(e) => handleChange("descricao", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12 }} sx={{ display: "flex", alignItems: "center" }}>
                    <ToggleButtonGroup
                        exclusive
                        value={dados.tipo}
                        onChange={(_, valor) => {
                            if (valor) handleChange("tipo", valor);
                        }}
                        aria-label="Tipo da solicitação"
                        sx={{ display: "flex", width: "100%" }}
                    >
                        <ToggleButton value="bug" aria-label="Bug" sx={{ flex: 1, color: "#D32F2F", borderColor: "#BDBDBD", gap: 0.75, "&.Mui-selected": { color: "#D32F2F", backgroundColor: "#FFEBEE", borderColor: "#BDBDBD" } }}>
                            <BugReportIcon fontSize="small" /> Bug
                        </ToggleButton>
                        <ToggleButton value="sugestao" aria-label="Sugestão" sx={{ flex: 1, color: "#8E24AA", borderColor: "#BDBDBD", gap: 0.75, "&.Mui-selected": { color: "#8E24AA", backgroundColor: "#F3E5F5", borderColor: "#BDBDBD" } }}>
                            <FavoriteIcon fontSize="small" /> Sugestão
                        </ToggleButton>
                        <ToggleButton value="migracao" aria-label="Migração" sx={{ flex: 1, color: "#1976D2", borderColor: "#BDBDBD", gap: 0.75, "&.Mui-selected": { color: "#1976D2", backgroundColor: "#E3F2FD", borderColor: "#BDBDBD" } }}>
                            <CompareArrowsIcon fontSize="small" /> Migração
                        </ToggleButton>
                    </ToggleButtonGroup>
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <TextField
                        label="Ambiente"
                        fullWidth
                        multiline
                        minRows={2}
                        value={dados.ambiente}
                        onChange={(e) => handleChange("ambiente", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <TextField
                        label="Atualizações"
                        fullWidth
                        value={dados.atualizacoes}
                        onChange={(e) => handleChange("atualizacoes", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        label="Link (arquivos)"
                        fullWidth
                        value={dados.link}
                        onChange={(e) => handleChange("link", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        label="Link (pasta)"
                        fullWidth
                        value={dados.pasta}
                        onChange={(e) => handleChange("pasta", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <TextField
                        label="Solução"
                        fullWidth
                        multiline
                        minRows={3}
                        value={dados.solucao}
                        onChange={(e) => handleChange("solucao", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <TextField
                        label="Testes (um por linha)"
                        fullWidth
                        multiline
                        minRows={4}
                        value={dados.testes}
                        onChange={(e) => handleChange("testes", e.target.value)}
                        sx={InputStyle}
                    />
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={loading || formularioInvalido}
                        sx={{
                            backgroundColor: "#523EAD",
                            textTransform: "uppercase",
                            borderRadius: "4px",
                            fontWeight: 500,
                            height: "48px"
                        }}
                    >
                        {loading ? (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CircularProgress size={16} sx={{ color: "#fff" }} />
                                Gerando critério...
                            </Box>
                        ) : (
                            "Gerar Critério"
                        )}
                    </Button>
                </Grid>

                {resultado && (
                    <Grid size={{ xs: 12 }}>
                        <Box
                            sx={{
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                padding: 2,
                                minHeight: "200px",
                                position: "relative"
                            }}
                        >
                            <Tooltip title="Copiar">
                                <IconButton
                                    onClick={copiarResultado}
                                    sx={{
                                        position: "absolute",
                                        top: 8,
                                        right: 8,
                                        color: "#523EAD"
                                    }}
                                >
                                    <ContentCopyIcon />
                                </IconButton>
                            </Tooltip>

                            <pre style={{ whiteSpace: "pre-wrap", marginTop: "24px" }}>
                                {resultado}
                            </pre>
                        </Box>
                    </Grid>
                )}

            </Grid>

            <Snackbar
                open={toast.open}
                autoHideDuration={2500}
                onClose={() => setToast({ ...toast, open: false })}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    severity={toast.tipo}
                    onClose={() => setToast({ ...toast, open: false })}
                    sx={{ width: "100%" }}
                >
                    {toast.mensagem}
                </Alert>
            </Snackbar>
        </Box>
    );
}
