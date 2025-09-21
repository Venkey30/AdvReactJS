import React, { useCallback } from 'react';
//import Counter from './Counter';
import ChildComp from './Childcomp';


function App() {
  var [myname, setMyname] = React.useState('');
  var k = React.useMemo(()=>{
    return [22, 33];
  }, []);
  var o = React.useMemo(()=>{
    return {country:'India'};
  }, []);
  var greeting = useCallback(()=>{
    alert("Hello Venky");
  }, []);
    return (
    <div className="border border-2 border-primary p-2 m-2">
      <h1>App Component</h1>
      {/* <Counter></Counter> */}
      <input 
        type="text" 
        onChange={(e)=>{
          setMyname(e.target.value);
        }}>
        </input>
        <h1>My Name is: {myname}</h1>
      <ChildComp x={2} y={"venkey"} z={k} w={o} t={greeting}></ChildComp>
      
    </div>
  );
}
export default App;