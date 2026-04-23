import { useState, useEffect } from "react";
import {
    TextField,
    Button,
    Box,
    CircularProgress,
    Grid,
    IconButton,
    Tooltip,
    Snackbar,
    Alert
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { gerarCriterio } from "../service/criterioService";
import type { CriterioSelecionado } from "../types/criterioSelecionado";
import { db } from "../db/db";

type Props = {
    criterioSelecionado: CriterioSelecionado | null;
};

export default function Formulario({ criterioSelecionado }: Props) {
    const [dados, setDados] = useState({
        cha: "",
        descricao: "",
        atualizacoes: "",
        link: "",
        pasta: "",
        solucao: "",
        testes: ""
    });

    const [resultado, setResultado] = useState("");
    const [loading, setLoading] = useState(false);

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
                atualizacoes: "",
                link: "",
                pasta: "",
                solucao: "",
                testes: ""
            });

            setResultado(criterioSelecionado.criterio || "");
        }
    }, [criterioSelecionado]);

    const formularioInvalido =
        !dados.cha.trim() ||
        !dados.descricao.trim() ||
        !dados.atualizacoes.trim() ||
        !dados.link.trim() ||
        !dados.pasta.trim() ||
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