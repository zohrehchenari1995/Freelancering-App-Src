import { useQuery } from "@tanstack/react-query";
import { getCategoryApi } from "../services/categoryService";

export default function useCategories() {
  const { isLoading, data } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategoryApi,
  });

  // {_.id,title,enTitle,...}.X.
  const { categories:rawCategories =[] } = data || {};

  // label,value...
  const categories = rawCategories.map((item) => ({
    label: item.title,
    value: item._id,
  }));

  const transformedCategories = rawCategories.map((item)=>({
      label:item.title,
      value:item.englishTitle,
  }));

  return{isLoading, categories, transformedCategories }
}
