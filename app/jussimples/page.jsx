"use client";

import { useState } from "react";
import styles from "./page.module.css";

const formatCurrency = (value) =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);

export default function JurosCompostos() {
    const [capital, setCapital] = useState(0);
    const [txJuros, setTxJuros] = useState(0);
    const [tempo, setTempo] = useState('');
    const [result, setResult] = useState(null);

    const calcularJuros = (e) => {
        e.preventDefault();

        const cap = Number.parseFloat(capital);
        const tx = Number.parseFloat(txJuros) / 100;
        const temp = Number.parseFloat(tempo);

        const montante = cap * (1 + tx) ** temp;
        const juros = montante - cap;

        setResult({
            juros,
            montante,
        });

    }
        return (
            <main className={styles.page}>
                <section className={styles.shell}>
                    <div className={styles.heading}>
                        <span className={styles.eyebrow}>FINANÇAS // 01</span>
                        <h1>Juros compostos<span>.</span></h1>
                        <p>Descubra o rendimento e o valor final do seu investimento em poucos segundos.</p>
                    </div>

                    <div className={styles.workspace}>
                        <form className={styles.form} onSubmit={calcularJuros}>
                            <div className={styles.formHeader}>
                                <span>01</span>
                                <h2>Dados da operação</h2>
                            </div>
                            <label>
                                Capital inicial
                                <div className={styles.inputWrap}>
                                    <span>R$</span>
                                    <input type="number" min="0" step="0.01" placeholder="0,00" value={capital} onChange={(e) => setCapital(e.target.value)} required />
                                </div>
                            </label>
                            <label>
                                Taxa de juros
                                <div className={styles.inputWrap}>
                                    <input type="number" min="0" step="0.01" placeholder="0,00" value={txJuros} onChange={(e) => setTxJuros(e.target.value)} required />
                                    <span>%</span>
                                </div>
                            </label>
                            <label>
                                Tempo da aplicação
                                <div className={styles.inputWrap}>
                                    <input type="number" min="0" step="0.01" placeholder="0" value={tempo} onChange={(e) => setTempo(e.target.value)} required />
                                    <span>meses</span>
                                </div>
                            </label>
                            <button className={styles.button} type="submit">Calcular resultado <span>↗</span></button>
                        </form>

                        <aside className={styles.results} aria-live="polite">
                            <div className={styles.resultsHeader}>
                                <span className={styles.eyebrow}>RESUMO</span>
                                <span className={styles.status}>● pronto</span>
                            </div>
                            <div className={styles.resultItem}>
                                <span>Rendimento</span>
                                <strong>{result ? formatCurrency(result.juros) : "R$ 0,00"}</strong>
                            </div>
                            <div className={`${styles.resultItem} ${styles.total}`}>
                                <span>Montante final</span>
                                <strong>{result ? formatCurrency(result.montante) : "R$ 0,00"}</strong>
                            </div>
                            <p className={styles.formula}>M = C × (1 + i)<sup>t</sup> · J = M - C</p>
                        </aside>
                    </div>
                </section>
            </main>
        );
        
}