import logo from './logo.svg';
import './App.css';
import RegisterForm from './components/RegisterForm';
import ProxyTester from './components/ProxyTester';

function App() {
  return (
    <div className="App">
      <h1>API Performance Monitor  </h1>
      <RegisterForm />
      <hr />
      <ProxyTester />
    </div>
  );
}

export default App;
