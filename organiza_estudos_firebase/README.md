# Organiza Estudos — Expo + Firebase

Aplicativo de tema livre para a atividade DDM. Inclui navegação em pilha e as telas Login, Home, Cadastro, Perfil, Editar e Sobre. Usa Firebase Authentication e Cloud Firestore.

## 1. Instalar
Instale o Node.js LTS. Abra o terminal dentro desta pasta e execute:

```bash
npm install
npx expo install react-native-screens react-native-safe-area-context
```

## 2. Configurar o Firebase
1. Acesse https://console.firebase.google.com/ e crie um projeto.
2. Em **Authentication > Sign-in method**, ative **E-mail/senha**.
3. Em **Firestore Database**, crie um banco de dados.
4. Nas configurações do projeto, adicione um aplicativo **Web** e copie o objeto de configuração.
5. Abra `src/firebase.js` e substitua todos os valores `COLOQUE_...` / `SEU_...` pelos dados reais do seu projeto.

Não compartilhe publicamente as credenciais do seu projeto.

## 3. Regras iniciais do Firestore
Para permitir que cada usuário acesse apenas seus próprios dados, publique estas regras em **Firestore Database > Rules**:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      match /tarefas/{taskId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 4. Executar
```bash
npx expo start
```
Leia o QR Code com o Expo Go ou pressione `w` para abrir a versão web (se os pacotes web estiverem instalados).

## O que o aplicativo faz
- Cadastro e login com e-mail e senha pelo Firebase Authentication.
- Criação, listagem em tempo real e exclusão de tarefas no Cloud Firestore.
- Visualização e edição do nome do perfil.
- Navegação entre as telas solicitadas no material de orientação.

## Observação
O projeto já está montado, mas precisa da configuração do seu próprio Firebase antes de autenticar e salvar dados. As credenciais são individuais e não podem ser inventadas.
