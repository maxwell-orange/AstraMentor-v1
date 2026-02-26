import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { RefreshCw } from 'lucide-react';

export function WebBrowser() {
    const [url, setUrl] = useState('https://waytoagi.feishu.cn/');
    const [input, setInput] = useState(url);

    const normalize = (s: string) => {
        if (!/^https?:\/\//i.test(s)) {
            return 'https://' + s;
        }
        return s;
    };

    const handleGo = () => {
        setUrl(normalize(input));
    };

    return (
        <div className="h-full flex flex-col bg-background">
            <div className="flex items-center p-2 border-b bg-muted/40 gap-2">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleGo();
                    }}
                    placeholder="https://example.com"
                    className="flex-1"
                />
                <Button size="sm" onClick={handleGo} className="h-8 px-3">
                    Go
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setUrl((prev) => prev)} title="Reload">
                    <RefreshCw className="w-4 h-4" />
                </Button>
            </div>
            <iframe
                src={url}
                className="flex-1 w-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
        </div>
    );
}
