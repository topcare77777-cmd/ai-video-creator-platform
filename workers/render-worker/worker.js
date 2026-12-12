import { buildFfmpegPlan } from './manifest.js';

export function createRenderWorker({ claimJob, completeJob, failJob, logger = console }) {
  return {
    async process(job) {
      try {
        const plan = buildFfmpegPlan(job.manifest, job.output_path || `${job.id}.mp4`);
        logger.info(`Render job ${job.id} siap diproses oleh FFmpeg.`, plan);
        throw new Error('FFmpeg execution adapter belum dikonfigurasi pada infrastructure worker.');
      } catch (error) {
        await failJob(job.id, error.message);
        logger.error(`Render job ${job.id} gagal: ${error.message}`);
        return { status: 'failed', error: error.message };
      }
    },
    async tick() {
      const job = await claimJob();
      return job ? this.process(job) : { status: 'idle' };
    },
    completeJob
  };
}
