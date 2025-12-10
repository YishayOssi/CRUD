import { DB } from "../DB/db.js";
import { nanoid } from 'nanoid'

export function ShowUsers(){
    console.table(DB.users);
}



export function CreateUser(username, role){
    const new_user = {id: nanoid(36), username: username, role: role}
    DB.users.push(new_user)
    DB.lastUpdate = new Date()
    console.log("User created successfully!");
}



export function ShowUserById(id){
   const user = DB.users.find(u => u.id === id);

    if (user) {
        console.table(user);
    } else {
        console.log("not found");
    }
}
   
   
export function SearchUserById(id){
    for (let i = 0; i < DB.users.length; i++){
        if (DB.users[i].id === id){
            return { bool: true, index: i }}}
    return { bool: false, index: -1 }}




export function UserUpdate(change, index, text){
    DB.users[index][change] = text
    DB.lastUpdate = new Date()
    console.log(`the ${change} Successfully modified...`)
}



export function DeletingUser(id){
    for (let i = 0; i < DB.users.length; i++){
        if (DB.users[i].id === id){
            DB.users.splice(i, 1)
            DB.lastUpdate = new Date()
            console.log("User deleted successfully!")
            return}}
console.log("User not found.")}
      


export function SearchByUsername(partial){
    const lower = partial.toLowerCase()
    const results = DB.users.filter(user => user.username.toLowerCase().includes(lower))
    console.table(results)}
    
    
