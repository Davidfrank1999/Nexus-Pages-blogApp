import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  CardAction,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { fetchBlogsByTags } from "@/services/documentServices";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function BlogsDisplay() {
  const [topics, setTopics] = useState([]);
  const tags = ["technology", "health", "food", "lifestyle"];

  // Helper function to capitalize first letter
  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);


  useEffect(() => {
    const loadBlogs = async () => {
      const data = await fetchBlogsByTags(tags);
      setTopics(data);
    };
    loadBlogs();
  }, []);

  return (
    <div className="space-y-12 px-8 md:px-16">
      {topics.map((topic, i) => (
        <div key={i}>
          {/* Topic Header */}
          <h2 className="text-3xl font-bold mb-6 text-gray-800">{capitalize(topic.title)}</h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {topic.cards.map((card, idx) => (
              <Link key={idx} to={`/blogRead/${card._id}`} className="no-underline">
                <Card className="flex flex-col justify-between p-6 h-full min-h-[240px] bg-white shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300 rounded-xl">
                  <CardHeader className="mb-2">
                    <CardTitle className="text-lg font-semibold text-gray-900">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 mb-4">
                    <CardDescription className="text-sm text-gray-600 line-clamp-3">
                      {card.excerpt}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-2 border-t border-gray-100">
                    <CardAction>
                      <div className="text-xs text-gray-500">
                        {card.author.name} • {new Date(card.updatedAt).toLocaleDateString()}
                      </div>
                    </CardAction>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>

          {/* Separator Between Topics */}
          {i !== topics.length - 1 && <Separator className="my-12" />}
        </div>
      ))}
    </div>
  );
}
