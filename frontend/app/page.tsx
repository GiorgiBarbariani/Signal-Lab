'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { AlertCircle, Activity, Database, Loader2, ExternalLink } from 'lucide-react'

const queryClient = new QueryClient()

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

interface Scenario {
  id: string
  name: string
  type: string
  status: string
  executedAt: string
  completedAt?: string
  result?: any
  errors?: any
}

interface FormData {
  name: string
  type: string
}

function SignalLabApp() {
  const [selectedScenario, setSelectedScenario] = useState<string>('')
  const queryClient = useQueryClient()

  const { register, handleSubmit, reset } = useForm<FormData>()

  const scenariosQuery = useQuery<Scenario[]>({
    queryKey: ['scenarios'],
    queryFn: async () => {
      const response = await axios.get(`${API_URL}/api/scenarios`)
      return response.data
    },
    refetchInterval: 5000,
  })

  const runScenarioMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await axios.post(`${API_URL}/api/scenarios/run`, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scenarios'] })
      reset()
    },
  })

  const scenarioTypes = [
    { value: 'system_error', label: 'System Error' },
    { value: 'high_load', label: 'High Load' },
    { value: 'slow_response', label: 'Slow Response' },
    { value: 'data_processing', label: 'Data Processing' },
    { value: 'api_call', label: 'API Call' },
  ]

  const onSubmit = (data: FormData) => {
    runScenarioMutation.mutate(data)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600'
      case 'failed':
        return 'text-red-600'
      case 'running':
        return 'text-yellow-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="container mx-auto p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Signal Lab</h1>
        <p className="text-muted-foreground">
          Observability Playground - Generate metrics, logs, and errors
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prometheus</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <a
              href="http://localhost:9090"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-1"
            >
              View Metrics <ExternalLink className="h-3 w-3" />
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Grafana</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <a
              href="http://localhost:3002"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-1"
            >
              View Dashboards <ExternalLink className="h-3 w-3" />
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loki</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <a
              href="http://localhost:3002/explore"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-1"
            >
              View Logs <ExternalLink className="h-3 w-3" />
            </a>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="run" className="space-y-4">
        <TabsList>
          <TabsTrigger value="run">Run Scenario</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="run">
          <Card>
            <CardHeader>
              <CardTitle>Run Scenario</CardTitle>
              <CardDescription>
                Execute a scenario to generate metrics, logs, and errors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Scenario Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter scenario name"
                    {...register('name', { required: true })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Scenario Type</Label>
                  <Select
                    id="type"
                    {...register('type', { required: true })}
                  >
                    <option value="">Select a scenario type</option>
                    {scenarioTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </Select>
                </div>

                <Button
                  type="submit"
                  disabled={runScenarioMutation.isPending}
                >
                  {runScenarioMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Run Scenario
                </Button>

                {runScenarioMutation.isError && (
                  <div className="text-red-600 text-sm">
                    Error running scenario. Please try again.
                  </div>
                )}

                {runScenarioMutation.isSuccess && (
                  <div className="text-green-600 text-sm">
                    Scenario started successfully!
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Scenario History</CardTitle>
              <CardDescription>
                Recent scenario executions and their results
              </CardDescription>
            </CardHeader>
            <CardContent>
              {scenariosQuery.isLoading ? (
                <div className="flex justify-center p-4">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              ) : scenariosQuery.isError ? (
                <div className="text-red-600">Error loading scenarios</div>
              ) : scenariosQuery.data && scenariosQuery.data.length > 0 ? (
                <div className="space-y-2">
                  {scenariosQuery.data.map((scenario) => (
                    <div
                      key={scenario.id}
                      className="border rounded-lg p-4 hover:bg-accent cursor-pointer"
                      onClick={() => setSelectedScenario(scenario.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{scenario.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Type: {scenario.type}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Started: {formatDate(scenario.executedAt)}
                          </p>
                        </div>
                        <span className={`text-sm font-medium ${getStatusColor(scenario.status)}`}>
                          {scenario.status}
                        </span>
                      </div>
                      {selectedScenario === scenario.id && scenario.result && (
                        <div className="mt-4 p-2 bg-muted rounded">
                          <pre className="text-xs overflow-auto">
                            {JSON.stringify(scenario.result, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No scenarios run yet</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function Page() {
  return (
    <QueryClientProvider client={queryClient}>
      <SignalLabApp />
    </QueryClientProvider>
  )
}