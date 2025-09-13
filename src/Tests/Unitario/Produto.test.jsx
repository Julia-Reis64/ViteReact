import { render, screen } from "@testing-library/react";
import {describe, it, expect} from "vitest";
import { Produto } from "../../../Components/Produto";

describe("Teste do componente Produto", () => {
    it("Deve renderizar o nome do produto corretamente", () =>{
        render(<Produto nome="Chuteira" preco="800"/>)

        const elementoProduto = screen.getByText("Chuteira");

        expect(elementoProduto).toBeInTheDocument();
    });

    it("Deve renderizar o preço do produto corretamente", () =>{
        render(<Produto nome="Bola" preco="400"/>);

        const preco = screen.getByText("R$ 400,00");

        expect(preco).toBeInTheDocument();
    })

});