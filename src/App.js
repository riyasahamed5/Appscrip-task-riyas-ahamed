import{Component} from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import Loader from "react-loader-spinner";
import './App.css';

class App extends Component {
  state={productsList:[], isLoading:true}
  componentDidMount(){
    this.getProducts();
  }

  getProducts=async()=>{
    const url="https://fakestoreapi.com/products";
    const response= await fetch(url);
    const data= await response.json();
    console.log(data)
    console.log(response)
    this.setState({productsList:data, isLoading:false})
  }

  renderLoader=()=>(
      <div>
        <Loader type="ThreeDots" color="#2fff05ff" height={100} width={100} />
      </div>
    )
  
   renderProducts=()=>{
    const{productsList}=this.state;
    return(
      <div>
      <ul className="aligining-card">{productsList.map(each=>(<ProductCard key={each.id} product={each}/>))}</ul>
      </div>
    )
  }
  
  

  render() {
    const {isLoading}=this.state;
    return (
      <div className="App">
        <Header />
        <div className="app-top1">
          <h1>DISCOVER OUR PRODUCTS</h1>
           <p>lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna  aute irur.</p>
        </div>
        <div>
          {isLoading?this.renderLoader():this.renderProducts()}
        </div>
        <Footer/>
      </div>
    );
  }
}
 

export default App;
