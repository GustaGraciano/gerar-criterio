import { useState, useEffect } from "react";
import {
    Container,
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Divider,
    Paper,
    Button
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";

import Formulario from "../components/Formulario";
import { db } from "../db/db";

export default function Home() {
    const [open, setOpen] = useState(false);
    const [criterios, setCriterios] = useState<any[]>([]);
    const [criterioSelecionado, setCriterioSelecionado] = useState<any | null>(null);

    const toggleDrawer = (state: boolean) => () => {
        setOpen(state);
    };

    useEffect(() => {
        const carregar = async () => {
            const dados = await db.criterios
                .reverse()
                .toArray();

            setCriterios(dados);
        };

        carregar();
    }, []);

    return (
        <>
            <AppBar position="static" sx={{ backgroundColor: "white" }}>
                <Toolbar>
                    <IconButton
                        edge="start"
                        color="inherit"
                        onClick={toggleDrawer(true)}
                    >
                        <MenuIcon sx={{ color: "#523EAD" }} />
                    </IconButton>

                    <Typography variant="h6" sx={{ color: "#523EAD", fontWeight: 700 }}>
                        Critério de aceite
                    </Typography>

                    <Box sx={{ flexGrow: 1 }} />

                    <Button
                        variant="outlined"
                        startIcon={<AddIcon />}
                        onClick={() => setCriterioSelecionado(null)}
                        sx={{ color: "#523EAD", borderColor: "#523EAD" }}
                    >
                        Novo
                    </Button>
                </Toolbar>
            </AppBar>

            <Drawer open={open} onClose={toggleDrawer(false)}>
                <Box sx={{ width: 300 }}>
                    <Typography sx={{ p: 2, fontWeight: 600, color: "#523EAD" }}>
                        Chamados anteriores
                    </Typography>

                    <Divider />

                    <List>
                        {criterios.map((item, index) => (
                            <ListItemButton
                                key={index}
                                selected={criterioSelecionado?.id === item.id}
                                onClick={() => {
                                    setCriterioSelecionado(item);
                                    setOpen(false);
                                }}
                            >
                                <ListItemText
                                    primary={`CHA: ${item.cha}`}
                                    secondary={item.descricao}
                                />
                            </ListItemButton>
                        ))}
                    </List>
                </Box>
            </Drawer>

            <Container maxWidth="md">
                <Paper sx={{mt: 2}}>
                    <Formulario criterioSelecionado={criterioSelecionado} />
                </Paper>
            </Container>
        </>
    );
}
