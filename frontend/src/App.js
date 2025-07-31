import logo from './logo.svg';
import './App.css';
import RegisterForm from './components/RegisterForm';
import ProxyTester from './components/ProxyTester';
import SlaReport from './components/SlaReport';

function App() {
  return (
    <div className="App">
      <h1>API Performance Monitor  </h1>
      <RegisterForm />
      <hr />
      <ProxyTester />
      <hr/>
      <SlaReport />
    </div>
  );
}

export default App;
