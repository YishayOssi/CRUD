import { question } from "readline-sync"
import {ShowUsers, CreateUser, ShowUserById, SearchUserById, UserUpdate, DeletingUser, SearchByUsername} from "../Services/functions.js"
let listi = ['username', 'role']


export function menu(){
let flag = true   
while(flag){
console.log();
const menu = Number(question(
`Please choose what you would like to do:
1. Show all users
2. Create a new user
3. Show user by id
4. User update
5. Deleting a user
6. Search by username
7. exit
`))

if(menu === 1){
ShowUsers()}


if(menu === 2){
let username = question("give me a username: ")
let role = question("give me a role: ") 
CreateUser(username, role)
}


if(menu === 3){
let id = question("What is the user ID? ")
ShowUserById(id)
}


if(menu === 4){
let id = question("What is the user ID? ")
let check_id = SearchUserById(id)
if(check_id.bool === true){
let update = question(
`What would you like to update?
1. username
2. role
`)
let Text_for_change = question("What's the update? ")
UserUpdate(listi[update-1], check_id.index, Text_for_change)}
else{console.log("not found!")}}


if(menu === 5){
let id = question("What is the user ID you want to delete? ") 
let Request_approval = question("Are you sure you want to delete this user? (y/n) ")
if(Request_approval == "y"){
DeletingUser(id)}
continue
}



if(menu === 6){
let text = question("Give me part of the username: ")
SearchByUsername(text)}




if(menu === 7){
flag = false}}}