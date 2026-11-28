import { CategoryPage, categoryMeta } from "@/components/CategoryPage";
export const dynamic = "force-dynamic";
export const generateMetadata = () => categoryMeta("banques");
export default function Page() { return <CategoryPage slug="banques"/>; }
