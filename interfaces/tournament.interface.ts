import { DateInterface } from "@/interfaces/date.interface";

export interface EndingInformation {
  startedAt: Date | DateInterface;
  endedAt: Date | DateInterface;
  rebuyCount: number;
  addOnCount: number;
}

export interface Tournament {
  id?: string;
  name: string;
  countPoints: boolean;
  startingStack: number;
  blindStructureId: string;
  date?: DateInterface;
  finished: boolean;
  endingInformation?: EndingInformation;
}

export interface TournamentParticipation {
  playerId: string;
  tournamentId: string;
  rank: number;
  points?: number;
}
