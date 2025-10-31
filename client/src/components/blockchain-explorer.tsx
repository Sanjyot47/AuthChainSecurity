import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Hash } from "lucide-react";
import { format } from "date-fns";
import type { BlockchainBlock } from "@shared/schema";

interface BlockchainExplorerProps {
  blocks: BlockchainBlock[];
}

export function BlockchainExplorer({ blocks }: BlockchainExplorerProps) {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Live Blockchain Explorer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch authentication transactions being recorded in real-time on the distributed ledger. 
            Each block is cryptographically linked to the previous one.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {blocks.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Hash className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Blocks Yet</h3>
                <p className="text-muted-foreground">
                  Create an account or login to see blockchain transactions in action.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {blocks.map((block, index) => (
                <Card
                  key={block.id}
                  className="border-l-4 border-l-primary/50 relative hover-elevate transition-all duration-300"
                  data-testid={`block-${block.blockNumber}`}
                >
                  {/* Connection line to previous block */}
                  {index < blocks.length - 1 && (
                    <div className="absolute left-[-2px] top-full w-0.5 h-4 bg-primary/30" />
                  )}

                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                          <span className="text-sm font-bold text-primary">
                            #{block.blockNumber}
                          </span>
                        </div>
                        <div>
                          <CardTitle className="text-lg">Block {block.blockNumber}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" />
                            {format(new Date(block.timestamp), "PPp")}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Block Hash */}
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Block Hash</p>
                      <p className="text-xs font-mono bg-muted px-3 py-2 rounded-md break-all" data-testid={`hash-${block.blockNumber}`}>
                        {block.hash}
                      </p>
                    </div>

                    {/* Previous Hash */}
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Previous Hash</p>
                      <p className="text-xs font-mono bg-muted px-3 py-2 rounded-md break-all">
                        {block.previousHash}
                      </p>
                    </div>

                    {/* Transactions */}
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-2">
                        Transactions ({block.transactions.length})
                      </p>
                      <div className="space-y-2">
                        {block.transactions.map((tx) => (
                          <div
                            key={tx.id}
                            className="bg-card border border-card-border rounded-lg p-3 space-y-2"
                            data-testid={`transaction-${tx.id}`}
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2">
                                <Badge variant={tx.action === "register" ? "default" : "secondary"}>
                                  {tx.action}
                                </Badge>
                                <span className="text-sm font-medium">{tx.username}</span>
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {format(new Date(tx.timestamp), "p")}
                              </span>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Credential Hash</p>
                              <p className="text-xs font-mono text-muted-foreground break-all">
                                {tx.credentialHash.substring(0, 48)}...
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Nonce */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Nonce:</span>
                      <span className="font-mono font-medium">{block.nonce}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
