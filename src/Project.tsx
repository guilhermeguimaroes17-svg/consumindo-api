import { useState } from "react";
import type { Cep } from "./types/cep";
import api from "./services/api";

export function Project() {
    const [cep, setCep] = useState<string>("");
    const [endereco, setEndereco] = useState<Cep | null>(null);
    const [error, setError] = useState<string>("");

    async function BuscarCep() {
        try {
            setError("");
            const response = await api.get(`/${cep}/json`);
            
            
            if (response.data.erro) {
                setError("CEP não encontrado.");
                setEndereco(null);
            } else {
                setEndereco(response.data);
            }
        } catch {
            setError("Erro ao buscar o CEP. Digite um CEP válido");
            setEndereco(null);
        }
    }

    return (
        <div>
            <input
                value={cep}
                onChange={e => setCep(e.target.value)}
                placeholder="Digite um cep"
            />
            <button onClick={BuscarCep}>Consultar</button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {endereco && (
                <div>
                    <p><strong>CEP:</strong> {endereco.cep}</p>
                    <p><strong>Rua:</strong> {endereco.logradouro}</p>
                    <p><strong>Bairro:</strong> {endereco.bairro}</p>
                    <p><strong>Cidade:</strong> {endereco.localidade} - {endereco.uf}</p>
                    <p><strong>DDD:</strong> {endereco.ddd}</p>
                    {}
                    {endereco.complemento && <p><strong>Complemento:</strong> {endereco.complemento}</p>}
                </div>
            )}
        </div>
    );
}
