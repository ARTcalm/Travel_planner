import { NavLink, Route, Routes, useLocation } from "react-router"
import style from "./menu.module.css"


export const Menu = () => {

  const location = useLocation()
  
  const getRP = (path:string) => {
    switch(path){
      case '/':
        return <div>main</div>
      case '/my-travels':
        return <div>travels</div>
      default:
        return <div></div>
      }
    }
    const RP = getRP(location.pathname)
        
    return(    
    <div className={style.mainBlock}>
        <div className={style.leftPanel}>
          <div className={style.topWidgets}>
            <NavLink to={"/"}><img src="./img/logo.svg"/></NavLink>
            <div>
              <NavLink to={"/favours"}><img src="./img/favours.svg"/></NavLink>
              <NavLink to={"/profile"}><img src="./img/profileIcon.svg"/></NavLink>
            </div>
          </div>
            <div className={style.menu}>
              <NavLink to={"/travels"}>Ваши путешествия</NavLink>
              <NavLink to={"/recommendations"}>Наши рекомендации</NavLink>
              <NavLink to={"/others-travels"}>Маршруты других</NavLink>
              <NavLink to={"/settings"}>Настройки</NavLink>
            </div>
          </div>
        <div className={style.rightPanel}>
          {RP}
        </div>
    </div> 
    )
}