npx create-expo-app@latest . or app name
-> create react native project

npm run reset-project 
-> it will clean the project structure

npx expo
-> run the project and can see o/p in phone if connected on same network

npx expo start --tunnel
-> run the project and can see o/p in phone even on diff network

ES7+ React/Redux/React-Native snippets (dsznajder)
-> install this extention too
-> type rnfe = crete a functional export component

// we use hook for theme

npm i @react-native-async-storage/async-storage
-> react native's simple promise based api for persisting small bits of data on a user's device.

-----------------------------------------------

we are useing convex for db. its alternative is firebase etc.

npm i convex
-> to insatll convex dependency

npx convex dev
-> login and create new project 

now we will create a schema, so create convex/schema.ts

----

query (get) -> ex. getToDos
mutation (create, update, delete) -> ex. create todo, update todo, delete todo

-- left at 1hr 4min --