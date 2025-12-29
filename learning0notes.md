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

--

convex/todos.ts
-> we created this to define the functions which will interact with the database.

https://docs.convex.dev/quickstart/react-native
-> get convex the setup guide from here

---

now for styleing, we created assets/styles

and now, add home.style.ts in this folder

--
to make the content of the app now overflow too much, instead of <View>; we use <SafeView>

-- 

npx expo install expo-linear-gradient
-> for the gradients, we need a package called Expo LinearGradient

then need to wrap the application in the <LinearGradient here add the params like colors and style></LinearGradient> component

-- 
for the status bar to change the color according to the theme, we use <StatusBar />
in this we can pass barStyle and according to which it will behave

--
now in the root we can create a components folder to store our components here


---- left at 1:37:29 -- 