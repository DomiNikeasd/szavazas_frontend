import { useEffect, useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css'
import TextBox from "../compontents/TextBox"
import Button from "../compontents/Button"
import { regisztracio } from "../api";
import { useNavigate } from "react-router-dom";

export default function RegistrationPage(){
    const navigation = useNavigate();

    const[email, setEmail]=useState("");
    const[felhasznalonev, setFelhasznalonev]=useState("");
    const[jelszo1, setJelszo1]=useState("");
    const[jelszo2, setJelszo2]=useState("");

    return(
        <div className="vh-100 d-flex justify-content-center align-items-center">
            <div style={{minWidth: 700}}>
                <div className="text-center fs-1 mb-5 ">Regisztráció</div>
                <TextBox title={"E-mail"} type={"email"} placeholder={"example@example.com"} value={email} setvalue={setEmail}/>
                <TextBox title={"Felhasználónév"} type={"text"} placeholder={"CigerNigany"} value={felhasznalonev} setvalue={setFelhasznalonev}/>
                <TextBox title={"Jelszó"} type={"password"} placeholder={"******"} value={jelszo1} setvalue={setJelszo1}/>
                <TextBox title={"Jelszó megerősítés"} type={"jelszo"} placeholder={"******"} value={jelszo2} setvalue={setJelszo2}/>
                <div className="text-center mt-2">
                    <Button content={"Regisztráció"} color={"dark"} onClick={async ()=>{
                        if(!email || !felhasznalonev || !jelszo1 || !jelszo2){
                            return alert("Hiányos bemeneti adat(ok)")
                        }
                        if(jelszo1!=jelszo2){
                            return alert("A jelszavak nem egyeznek")
                        }
                        const res = await regisztracio(email, felhasznalonev, jelszo1);
                        alert(res.message)
                        console.log(res.message);
                        if (res.result){
                            navigation('/login')
                        }
                    }}/>
                </div>
            </div>
        </div>
    )
}