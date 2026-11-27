import FirstComponent from './components/FirstComponent';
import { JsxExpressions } from './components/JsxExpressions';
import { ConditionalRendering } from './components/ConditionalRendering';
import { HelloGreet }    from  './components/HelloGreet';
import { HelloAgain }    from  './components/HelloAgain';


export default function App() {
  return (
    <main>
      <h1>React 18 + Vite Fundamentals</h1>
     <FirstComponent/>
      <JsxExpressions/>
      <ConditionalRendering/>  
    </main>
  );
}
