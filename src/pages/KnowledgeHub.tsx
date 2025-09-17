import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Globe, BookOpen, Tag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { ScrollArea } from '../components/ui/scroll-area';
import { knowledgeCards } from '../data/demoData';
import type { KnowledgeCard } from '../types';

const KnowledgeHub = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<'all' | 'en' | 'hi'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeCard | null>(null);

  const categories = Array.from(new Set(knowledgeCards.map(card => card.category)));

  const filteredCards = knowledgeCards.filter(card => {
    const matchesSearch = card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLanguage = selectedLanguage === 'all' || card.language === selectedLanguage;
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    
    return matchesSearch && matchesLanguage && matchesCategory;
  });

  return (
    <div className="p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Knowledge Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Explore mental health resources in English and Hindi
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-4">
                {/* Search */}
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search articles and resources..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Language Filter */}
                <div className="flex gap-2">
                  <Button
                    variant={selectedLanguage === 'all' ? 'default' : 'outline'}
                    onClick={() => setSelectedLanguage('all')}
                    size="sm"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    All
                  </Button>
                  <Button
                    variant={selectedLanguage === 'en' ? 'default' : 'outline'}
                    onClick={() => setSelectedLanguage('en')}
                    size="sm"
                  >
                    English
                  </Button>
                  <Button
                    variant={selectedLanguage === 'hi' ? 'default' : 'outline'}
                    onClick={() => setSelectedLanguage('hi')}
                    size="sm"
                  >
                    हिंदी
                  </Button>
                </div>

                {/* Category Filter */}
                <div className="flex gap-2">
                  <Button
                    variant={selectedCategory === 'all' ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory('all')}
                    size="sm"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    All Categories
                  </Button>
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? 'default' : 'outline'}
                      onClick={() => setSelectedCategory(category)}
                      size="sm"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Knowledge Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg line-clamp-2">
                      {card.title}
                    </CardTitle>
                    <Badge 
                      variant="secondary" 
                      className={`ml-2 ${card.language === 'hi' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}
                    >
                      {card.language === 'hi' ? 'हिंदी' : 'EN'}
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    {card.category}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                    {card.content}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full mt-4" 
                    size="sm"
                    onClick={() => setSelectedArticle(card)}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredCards.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No articles found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </motion.div>
        )}

        {/* Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Mental Health Resources
              </CardTitle>
              <CardDescription>
                Comprehensive guides and articles for better mental wellness
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Evidence-Based
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    All content is reviewed by mental health professionals
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Bilingual Support
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Resources available in English and Hindi
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Tag className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Easy to Find
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Organized by topics and searchable by keywords
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Article Modal */}
        <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh]">
            <DialogHeader>
              <div className="flex items-start justify-between">
                <DialogTitle className="text-xl pr-8">
                  {selectedArticle?.title}
                </DialogTitle>
                <div className="flex gap-2">
                  <Badge 
                    variant="secondary" 
                    className={selectedArticle?.language === 'hi' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}
                  >
                    {selectedArticle?.language === 'hi' ? 'हिंदी' : 'EN'}
                  </Badge>
                  <Badge variant="outline">
                    <BookOpen className="w-3 h-3 mr-1" />
                    {selectedArticle?.category}
                  </Badge>
                </div>
              </div>
            </DialogHeader>
            
            <ScrollArea className="max-h-[60vh] pr-4">
              <div className="space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedArticle?.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Full Content */}
                <div className="prose prose-sm max-w-none">
                  <div 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line"
                    style={{ fontFamily: 'inherit' }}
                  >
                    {selectedArticle?.fullContent || selectedArticle?.content}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default KnowledgeHub;