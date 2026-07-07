# 📱 Clientes App 

Aplicativo mobile desenvolvido como atividade acadêmica com o objetivo de praticar o desenvolvimento de aplicações em **React Native** utilizando **Expo**, além da integração com uma **API REST** e persistência local de dados com **SQLite**.

O projeto foi desenvolvido em duas etapas, permitindo o aprendizado tanto da comunicação entre front-end e back-end quanto do armazenamento local de dados para geração de um aplicativo executável.

## Tecnologias utilizadas

- React Native
- Expo
- Node.js
- SQLite
- JavaScript
- TypeScript
- CSS

## Estrutura do projeto

O projeto está dividido em duas versões (branches):

### Branch `main`

Versão desenvolvida durante as aulas para demonstrar a comunicação entre um aplicativo React Native e uma **API REST** construída em **Node.js**.

Nessa etapa foram implementadas as operações de CRUD consumindo a API desenvolvida pelo professor.

> **Observação:** devido às limitações da configuração utilizada em sala, essa versão funcionava apenas pelo **Expo Web**, não sendo possível executá-la corretamente no aplicativo Expo Go em dispositivos móveis.

### Branch `sqlite`

Esta é a versão principal e mais completa do projeto.

A API foi substituída por um banco de dados local utilizando **SQLite**, permitindo que todas as operações fossem realizadas diretamente no dispositivo.

Com essa adaptação foi possível gerar um **APK funcional**, tornando o aplicativo independente de um servidor e executável em dispositivos Android.

Esta branch representa a versão final do projeto.

## Funcionalidades

- Cadastro de clientes;
- Atualização de informações dos clientes;
- Exclusão de clientes;
- Listagem de clientes cadastrados;
- Armazenamento local utilizando SQLite;
- Interface mobile desenvolvida com React Native.
  

## Imagens do Aplicativo
![Tela1](images/cli1.jpeg)
![Tela2](images/cli2.jpeg)
![Tela3](images/cli3.jpeg)
![Tela4](images/cli4.jpeg)
![Tela5](images/cli5.jpeg)


Nota do professor: NodejsMysqlReactNative
Aula Simulando um API RestFull 
Pra rodar (n vai funcionar no mobile)
start no xampp 
1- node index.js
2- npx expo start (-c pra limpar cache)

testar api : http://localhost:3000/clientes
