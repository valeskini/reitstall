import React, { useLayoutEffect } from "react";
import { TransitionGroup, CSSTransition } from "react-transition-group";
import Impressum from "../Impressum/Impressum";
import Datenschutz from "../Impressum/Datenschutz";
import Home from "../Home/Home";
import UberMich from "../UberMich/UberMich";
import NotFound from "../NotFound/NotFound";
import Haltung from "../Haltung/Haltung";
import Reitunterricht from "../Reitunterricht/Reitunterricht";
import Kontakt from "../Kontakt/Kontakt";
import Ferienlager from "../Ferienlager/Ferienlager";
import FerienlagerFürFortgeschrittene from "../FerienlagerFürFortgeschrittene/Ferienlager";
import Reitweise from "../Reitweise/Reitweise";
import AbHofVerkauf from "../AbHofVerkauf/AbHofVerkauf";

import {
  BrowserRouter as Router,
  Link,
  Route,
  Redirect,
  NavLink,
  useLocation,
  Switch as RouterSwitch,
} from "react-router-dom";

const Switch = () => {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="content">
      <TransitionGroup>
        <CSSTransition key={location.key} classNames="fade" timeout={300}>
          <RouterSwitch location={location}>
            <Route path="/" exact>
              <Home />
            </Route>
            <Route path="/ÜberMich">
              <UberMich />
            </Route>
            <Route path="/Reitweise">
              <Reitweise />
            </Route>
            <Route path="/Haltung">
              <Haltung />
            </Route>
            <Route path="/Reitunterricht">
              <Reitunterricht />
            </Route>
            {/* <Route path="/Ferienlager">
              <Ferienlager />
            </Route> */}
            {/* <Route path="/FerienlagerFürFortgeschrittene">
              <FerienlagerFürFortgeschrittene />
            </Route> */}
            <Route path="/Kontakt">
              <Kontakt />
            </Route>
            {/* <Route path="/AbHofVerkauf">
              <AbHofVerkauf />
            </Route> */}
            <Route path="/Impressum">
              <Impressum />
            </Route>
            <Route path="/Datenschutz">
              <Datenschutz />
            </Route>
            <Route path="*">
              <NotFound />
            </Route>
          </RouterSwitch>
        </CSSTransition>
      </TransitionGroup>
    </div>
  );
};

export default Switch;
