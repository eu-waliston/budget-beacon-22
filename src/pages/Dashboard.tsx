import { DollarSign, TrendingUp, Users, FolderOpen, AlertTriangle, CheckCircle } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { ChartCard } from "@/components/ChartCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  // Sample data for charts
  const costData = [
    { name: 'Jan', value: 12000 },
    { name: 'Fev', value: 19000 },
    { name: 'Mar', value: 15000 },
    { name: 'Abr', value: 22000 },
    { name: 'Mai', value: 18000 },
    { name: 'Jun', value: 25000 },
  ];

  const distributionData = [
    { name: 'Custos Fixos', value: 45 },
    { name: 'Custos Variáveis', value: 35 },
    { name: 'Custos Diretos', value: 20 },
  ];

  const recentProjects = [
    { id: 1, name: 'Sistema ERP Cliente A', status: 'desenvolvimento', progress: 75, budget: 85000 },
    { id: 2, name: 'App Mobile B2B', status: 'implantacao', progress: 90, budget: 45000 },
    { id: 3, name: 'Dashboard Analytics', status: 'pre-venda', progress: 25, budget: 32000 },
    { id: 4, name: 'Integração API Cloud', status: 'pos-venda', progress: 100, budget: 18000 },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'desenvolvimento': { label: 'Desenvolvimento', variant: 'secondary' as const },
      'implantacao': { label: 'Implantação', variant: 'default' as const },
      'pre-venda': { label: 'Pré-venda', variant: 'outline' as const },
      'pos-venda': { label: 'Pós-venda', variant: 'secondary' as const },
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || { label: status, variant: 'outline' as const };
    return <Badge variant={config.variant} className="text-xs">{config.label}</Badge>;
  };

  return (
    <div className="space-y-8 p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Dashboard Financeiro
        </h1>
        <p className="text-muted-foreground">
          Visão geral dos custos, receitas e projetos em andamento
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Receita Total"
          value="R$ 125.430"
          change={12.5}
          changeType="increase"
          icon={<DollarSign className="w-5 h-5" />}
          description="Faturamento mensal atual"
        />
        <MetricCard
          title="Custos Totais"
          value="R$ 87.250"
          change={-3.2}
          changeType="decrease"
          icon={<TrendingUp className="w-5 h-5" />}
          description="Redução em custos operacionais"
        />
        <MetricCard
          title="Projetos Ativos"
          value="12"
          change={25.0}
          changeType="increase"
          icon={<FolderOpen className="w-5 h-5" />}
          description="Novos projetos iniciados"
        />
        <MetricCard
          title="Equipe"
          value="28"
          change={0}
          changeType="neutral"
          icon={<Users className="w-5 h-5" />}
          description="Colaboradores ativos"
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="Evolução de Custos (6 meses)"
          type="bar"
          data={costData}
        />
        <ChartCard
          title="Distribuição de Custos"
          type="pie"
          data={distributionData}
        />
      </div>

      {/* Projects and Alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Projects */}
        <Card className="lg:col-span-2 bg-gradient-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Projetos Recentes</CardTitle>
            <Button variant="outline" size="sm">Ver Todos</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{project.name}</h4>
                      {getStatusBadge(project.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Progresso: {project.progress}%</span>
                      <span>Orçamento: R$ {project.budget.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 mt-2">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Alertas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
                <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Orçamento Cloud</p>
                  <p className="text-xs text-muted-foreground">AWS custando 15% acima do previsto</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg border border-accent/20">
                <CheckCircle className="w-4 h-4 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Meta Atingida</p>
                  <p className="text-xs text-muted-foreground">Receita mensal superou projeção</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
                <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Certificação</p>
                  <p className="text-xs text-muted-foreground">3 certificações vencem em 30 dias</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;