<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Robô Recrutador

## Visão Geral

O **Robô Recrutador** é uma aplicação inteligente projetada para ajudar candidatos a otimizar seus currículos. Ele atua como um assistente pessoal, analisando a compatibilidade 
entre uma vaga de emprego e o currículo do usuário. Ao fornecer uma análise detalhada, a aplicação capacita o usuário a tomar decisões informadas para aumentar suas chances de 
sucesso no processo seletivo.

## Projeto no ar

https://github.com/user-attachments/assets/88d0a371-a81c-4b48-a131-145077550749

## Funcionalidades Principais

  * **Análise de Compatibilidade**: A aplicação gera uma nota de compatibilidade, que varia de 0 a 100, indicando o quão alinhado o currículo está com os requisitos da vaga.
  * **Múltiplas Entradas de Currículo**: O usuário pode colar o texto de seu currículo em uma caixa de texto ou fazer o upload de arquivos nos formatos `.pdf`, `.docx` ou `.txt`.
  * **Edição e Otimização em Tempo Real**: O usuário pode editar o conteúdo do currículo diretamente na interface. A nota de compatibilidade e as análises são atualizadas em tempo real,
    permitindo que o usuário veja o impacto de cada alteração.
  * **Análise Detalhada**: O resultado é segmentado em seções claras e fáceis de ler:
      * **Habilidades Técnicas em Comum**: Lista as competências técnicas presentes tanto na vaga quanto no currículo.
      * **Soft Skills em Comum**: Identifica as habilidades interpessoais e comportamentais relevantes para a vaga.
      * **Oportunidades de Melhoria**: Sugere áreas específicas no currículo que podem ser aprimoradas para melhor se adequar à descrição da vaga, ajudando a preencher as lacunas identificadas pela IA.
  * **Geração de Carta de Apresentação**: Com base na análise, a IA gera um rascunho de uma carta de apresentação personalizada, destacando as qualificações e experiências mais relevantes do currículo para a vaga.

## Como Usar

1.  **Acesse a Interface**: Abra a aplicação no seu navegador.
2.  **Cole a Vaga**: Copie e cole a descrição completa da vaga de emprego no campo "Vaga".
3.  **Insira seu Currículo**: Cole o texto do seu currículo no campo "Currículo" ou faça o upload do arquivo (`.pdf`, `.docx` ou `.txt` ) correspondente.
4.  **Clique em Analisar**: Pressione o botão **"Analisar Compatibilidade"** para que a IA processe as informações.
5.  **Otimize**: Revise a nota de compatibilidade e as seções de análise. Use as "Oportunidades de Melhoria" para guiar suas edições no currículo. Observe como as alterações em tempo real afetam sua nota de compatibilidade.
6.  **Gere a Carta de Apresentação**: Utilize o rascunho de carta de apresentação gerado pela IA como ponto de partida para criar seu documento final.

## Visualize no AI Studio
 https://ai.studio/apps/drive/1lDCYCMkCRulfw3qjnaGg_CIKXIf2PrWO

## Deploy no Google Cloud
https://rob-recrutador-com-ia-945353783887.us-west1.run.app/

## Executar Localmente

- **Pré-requisitos**: Node.js
  
### Instruções

1. Instale as dependencias:
   `npm install`
2. Defina `GEMINI_API_KEY` em [.env.local](.env.local) para sua chave de API Gemini
3. Inicie o app:
   `npm run dev`
