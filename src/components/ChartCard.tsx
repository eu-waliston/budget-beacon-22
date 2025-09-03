import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ChartCardProps {
  title: string;
  type: 'bar' | 'pie';
  data: any[];
  className?: string;
}

export function ChartCard({ title, type, data, className }: ChartCardProps) {
  return (
    <Card className={`bg-gradient-card border-border/50 hover:shadow-elevated transition-all duration-300 ${className || ''}`}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full flex items-center justify-center">
          {type === 'bar' ? (
            <div className="w-full h-full flex items-end justify-around gap-2 px-4">
              {data.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-2 flex-1">
                  <div 
                    className="w-full bg-gradient-primary rounded-t-lg min-h-[20px] flex items-end justify-center transition-all duration-500"
                    style={{ height: `${(item.value / Math.max(...data.map(d => d.value))) * 200}px` }}
                  >
                    <span className="text-xs text-white font-medium mb-2">
                      {item.value.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 w-full">
              {data.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ 
                        backgroundColor: `hsl(${225 + index * 40}, 77%, ${32 + index * 10}%)` 
                      }}
                    />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}