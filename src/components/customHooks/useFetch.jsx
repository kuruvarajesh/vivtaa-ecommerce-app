import { useEffect, useState } from "react"

  

const useFetch = (url) => {
    const [products,setData] = useState([])
    const [loading, setLoading] = useState(true)


  useEffect(() => {
    fetchProducts()
  }, [url])

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    }
    const productsData = await fetch(url, options)
    const allProducts = await productsData.json();
    setLoading(false)
    setData(allProducts)
  }

  return {loading, products}

}

export default useFetch